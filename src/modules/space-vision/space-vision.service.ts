import { Injectable } from '@nestjs/common';
import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceVisionAnalysis } from './space-vision.types';

@Injectable()
export class SpaceVisionService {
  constructor(private readonly itemLLMService: ItemLLMService) {}

  async analyzeImages(images: SpaceAssetEntity[]): Promise<SpaceVisionAnalysis> {
    if (!images.length) {
      return {
        detectedItems: [],
        spatialLayout: [],
        roomType: 'unknown',
        theme: 'unspecified',
        zones: [],
        renderBlueprint: { confidence: 0, notes: ['No images provided. Falling back to text-only generation.'] },
      };
    }

    const labels = this.inferLabelsFromImages(images);
    const detectedItems = labels.map((label, index) =>
      this.itemLLMService.normalizeDefinition({
        type: label,
        name: label,
        position: { x: index - 1, y: 0, z: index % 2, unit: 'm' },
        meta: {
          grouping: this.groupingForLabel(label),
          description: `${label} inferred from uploaded room imagery.`,
          llm: { provider: 'mock-vision', confidence: 0.72, promptVersion: 'space-vision-v1' },
        },
      }),
    );

    return {
      detectedItems,
      spatialLayout: detectedItems.map((item) => ({
        itemType: item.type,
        position: item.position,
        confidence: item.meta.llm?.confidence ?? 0.72,
        reason: `${item.name} placement inferred from image composition.`,
      })),
      roomType: this.inferRoomType(labels),
      theme: this.inferTheme(images),
      zones: this.inferZones(detectedItems),
      renderBlueprint: {
        confidence: 0.72,
        notes: [
          `${images.length} image${images.length === 1 ? '' : 's'} analyzed.`,
          'Vision output is mocked but shaped for a future vision-capable LLM provider.',
        ],
      },
    };
  }

  private inferLabelsFromImages(images: SpaceAssetEntity[]): string[] {
    const text = images
      .map((image) => `${image.storageKey} ${String(image.metadata.originalName ?? '')}`.toLowerCase())
      .join(' ');
    const labels = new Set<string>();
    if (/bed|bedroom/.test(text)) labels.add('bed');
    if (/office|study|desk|work/.test(text)) {
      labels.add('desk');
      labels.add('chair');
      labels.add('lamp');
    }
    if (/living|sofa|lounge/.test(text)) {
      labels.add('sofa');
      labels.add('table');
      labels.add('tv-screen');
    }
    if (/kitchen|counter|stove|sink/.test(text)) {
      labels.add('kitchen-counter');
      labels.add('sink');
      labels.add('stove');
    }
    if (/plant|decor|style|inspiration/.test(text)) labels.add('plant');
    if (!labels.size) {
      labels.add('chair');
      labels.add('table');
      labels.add('lamp');
    }
    return [...labels].slice(0, 10);
  }

  private inferRoomType(labels: string[]): string {
    if (labels.includes('bed')) return 'bedroom';
    if (labels.includes('kitchen-counter')) return 'kitchen';
    if (labels.includes('desk')) return 'work-study';
    if (labels.includes('sofa')) return 'living-room';
    return 'general-purpose-room';
  }

  private inferTheme(images: SpaceAssetEntity[]): string {
    const text = images.map((image) => String(image.metadata.originalName ?? '')).join(' ').toLowerCase();
    if (/industrial|concrete|metal/.test(text)) return 'industrial';
    if (/minimal|white|clean/.test(text)) return 'minimal';
    if (/warm|wood|cozy/.test(text)) return 'warm-modern';
    return 'modern';
  }

  private inferZones(items: ItemDefinitionInterface[]) {
    const grouped = new Map<string, string[]>();
    items.forEach((item) => {
      const grouping = item.meta.grouping ?? this.groupingForLabel(item.type);
      grouped.set(grouping, [...(grouped.get(grouping) ?? []), item.type]);
    });

    return [...grouped.entries()].map(([key, itemTypes]) => ({
      key,
      label: key.replace(/-/g, ' '),
      itemTypes,
    }));
  }

  private groupingForLabel(label: string): string {
    if (/bed/.test(label)) return 'sleep-zone';
    if (/desk|chair|lamp/.test(label)) return 'workspace-zone';
    if (/sofa|tv|table/.test(label)) return 'lounge-zone';
    if (/counter|sink|stove/.test(label)) return 'prep-zone';
    return 'decor-zone';
  }
}
