import { Injectable } from '@nestjs/common';
import {
  AiDesignInsightInterface,
  AiDesignLayoutInterface,
  AiDesignRecommendationInterface,
  SpaceItemInterface,
} from '../../common/interfaces/space-item.interface';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { normalizeEnrichedItems } from '../ai/spatial-engine-validator';

export interface GenerateAiDesignInput {
  theme: ThemeEntity;
  currentItems: SpaceItemInterface[];
  roomPhotos?: string[];
}

@Injectable()
export class AiDesignService {
  async generateDesign(input: GenerateAiDesignInput): Promise<AiDesignInsightInterface> {
    const prompt = this.buildPrompt(input);
    const recommendations = this.recommendMissingItems(input.theme, input.currentItems);
    const layoutItems = this.dedupeItems([...input.currentItems, ...recommendations.map((item) => this.itemFromRecommendation(item))]);
    const requestedLayout = await this.requestGeminiLayout(input.theme, layoutItems);
    const collisionAwareItems = normalizeEnrichedItems(requestedLayout, layoutItems);
    const collisionWasAdjusted = collisionAwareItems.some((item) => item.collision?.adjusted);

    return {
      verdict: `Mock Gemini arranged ${collisionAwareItems.length} item${collisionAwareItems.length === 1 ? '' : 's'} for ${input.theme.name}.`,
      improvements: [
        `Prompt prepared for Gemini: ${prompt}`,
        'Grouped high-utility items near the user path and decor items toward visual anchor points.',
        ...(collisionWasAdjusted
          ? ['A deterministic collision pass adjusted near-overlapping items to preserve the 0.5m walking-path buffer.']
          : []),
        input.roomPhotos?.length
          ? `Factored in ${input.roomPhotos.length} room photo reference${input.roomPhotos.length === 1 ? '' : 's'}.`
          : 'Room photos were not provided, so placement uses theme heuristics only.',
      ],
      recommendations,
      layout: collisionAwareItems.map((item) => this.layoutFromItem(item)),
    };
  }

  private buildPrompt({ theme, currentItems, roomPhotos }: GenerateAiDesignInput): string {
    const itemNames = currentItems.map((item) => item.name).join(', ') || 'no current items';
    const suggestions = this.themeSpecificSuggestionNames(theme).join(', ') || 'theme-specific accents';
    const photoContext = roomPhotos?.length ? ` Room photos: ${roomPhotos.join(', ')}.` : '';

    return [
      `You are an interior designer. For the theme ${theme.name}, organize these items ${itemNames} in a 3D coordinate system.`,
      `Suggest missing items like ${suggestions}.`,
      'Act as a collision-avoidance engine. Ensure the bounding boxes of items calculated by their dimensions do not overlap.',
      'Provide at least 0.5 units of walking-path buffer between major furniture pieces.',
      'Return JSON with position, rotation, dimensions, shapeType, material, mass, isDraggable, and collision metadata.',
      photoContext,
    ].join(' ');
  }

  private recommendMissingItems(theme: ThemeEntity, currentItems: SpaceItemInterface[]): AiDesignRecommendationInterface[] {
    const currentNames = new Set(currentItems.map((item) => normalizeName(item.name)));
    const themeSuggestions = this.themeSpecificSuggestionNames(theme);

    return themeSuggestions
      .filter((name) => !currentNames.has(normalizeName(name)))
      .map((name) => ({
        name,
        reason: `${name} reinforces ${theme.name} without changing the core room layout.`,
      }));
  }

  private themeSpecificSuggestionNames(theme: ThemeEntity): string[] {
    const themeName = normalizeName(`${theme.key} ${theme.name}`);

    if (themeName.includes('cozy-nook') || themeName.includes('cozy')) {
      return ['Warm Stand Lamp', 'Fleece Blanket'];
    }

    if (themeName.includes('cyberpunk')) {
      return ['Neon Sign', 'Metal Desk'];
    }

    return theme.keyElements.slice(0, 2);
  }

  private itemFromRecommendation(recommendation: AiDesignRecommendationInterface): SpaceItemInterface {
    return {
      name: recommendation.name,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
    };
  }

  private dedupeItems(items: SpaceItemInterface[]): SpaceItemInterface[] {
    const byName = new Map<string, SpaceItemInterface>();
    items.forEach((item) => {
      const name = item.name.trim();
      if (name) {
        byName.set(normalizeName(name), { ...item, name });
      }
    });
    return [...byName.values()];
  }

  private async requestGeminiLayout(theme: ThemeEntity, items: SpaceItemInterface[]): Promise<SpaceItemInterface[]> {
    return items.map((item, index) => this.layoutForItem(item, index, items.length, theme));
  }

  private layoutForItem(
    item: SpaceItemInterface,
    index: number,
    total: number,
    theme: ThemeEntity,
  ): SpaceItemInterface {
    const radius = this.radiusForTheme(theme);
    const angle = total <= 1 ? 0 : (index / total) * Math.PI * 2;
    const x = Number((Math.cos(angle) * radius).toFixed(2));
    const z = Number((Math.sin(angle) * radius).toFixed(2));
    const y = this.heightForItem(item.name);

    return {
      name: item.name,
      position: [x, y, z],
      rotation: item.rotation ?? [0, angle, 0],
    };
  }

  private layoutFromItem(item: SpaceItemInterface): AiDesignLayoutInterface {
    return {
      name: item.name,
      coords: item.position,
      rotation: item.rotation,
      dimensions: item.dimensions ?? { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' },
      shapeType: item.shapeType ?? 'box',
      material: item.material,
      mass: item.mass ?? 0,
      isDraggable: item.isDraggable ?? true,
      collision: item.collision ?? { buffer: 0.5, adjusted: false, overlapsResolved: 0 },
    };
  }

  private radiusForTheme(theme: ThemeEntity): number {
    const themeName = normalizeName(`${theme.key} ${theme.name}`);
    if (themeName.includes('cozy')) return 1.6;
    if (themeName.includes('cyberpunk')) return 2.2;
    return 1.9;
  }

  private heightForItem(name: string): number {
    const normalized = normalizeName(name);
    if (normalized.includes('sign')) return 1.8;
    if (normalized.includes('lamp')) return 0.7;
    if (normalized.includes('blanket') || normalized.includes('rug')) return 0.08;
    return 0.35;
  }
}

function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
