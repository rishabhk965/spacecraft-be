import { Injectable } from '@nestjs/common';
import { SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import {
  fallbackBeautifiedItems,
  fallbackShapeForItem,
  normalizeDesignVerdict,
  normalizeEnrichedItems,
  normalizeItemShape,
  normalizeRecommendations,
} from './spatial-engine-validator';
import {
  SpatialBeautifyResult,
  SpatialDesignVerdict,
  SpatialItemShape,
  SpatialLayoutInput,
  SpatialRecommendation,
} from './spatial-engine.types';
import { LlmProviderService } from './llm-provider.service';

@Injectable()
export class AiOrchestratorService {
  constructor(private readonly llmProviderService: LlmProviderService) {}

  async getItemShape(itemName: string): Promise<SpatialItemShape> {
    try {
      const response = await this.llmProviderService.generateJson<unknown>(
        `Return JSON only for item geometry: {"shapeType":"box|cylinder|sphere","dimensions":{"width":number,"height":number,"depth":number,"unit":"m"},"confidence":number}. Item: ${itemName}`,
      );
      return normalizeItemShape(itemName, response, 'gemini');
    } catch {
      return {
        ...fallbackShapeForItem(itemName),
        confidence: 0.45,
        provider: 'fallback',
      };
    }
  }

  async beautifySpace(input: SpatialLayoutInput): Promise<SpatialBeautifyResult> {
    const fallbackItems = fallbackBeautifiedItems(input.items);

    try {
      const response = await this.llmProviderService.generateJson<{ items?: unknown[]; verdict?: unknown }>(
        [
          'Return JSON only in this shape:',
          '{"items":[{"name":"string","shapeType":"box|cylinder|sphere","dimensions":{"width":number,"height":number,"depth":number,"unit":"m"},"position":[x,y,z],"rotation":[x,y,z],"material":{"color":"#RRGGBB","finish":"matte|gloss|fabric|wood|metal"},"mass":number,"isDraggable":boolean,"collision":{"buffer":0.5,"adjusted":boolean,"overlapsResolved":number},"confidence":number,"reasoning":"string"}],"verdict":{"score":number,"verdict":"string","strengths":["string"],"issues":["string"],"improvements":["string"]}}',
          'Room bounds are x:-5..5 and z:-5..5. Do not output coordinates outside the room. Furniture should sit on the floor.',
          'Act as a collision-avoidance engine. Use item dimensions to calculate bounding boxes. Ensure bounding boxes do not overlap and keep at least 0.5 units of walking-path buffer between major furniture pieces.',
          `Theme: ${JSON.stringify(input.theme)}.`,
          `Items: ${JSON.stringify(input.items)}.`,
        ].join('\n'),
      );
      const normalizedItems = normalizeEnrichedItems(response.items ?? [], fallbackItems);
      const items = normalizedItems.length ? normalizedItems : fallbackItems;
      const verdict = normalizeDesignVerdict(response.verdict);
      if (items.some((item) => item.collision?.adjusted)) {
        verdict.improvements = [
          ...verdict.improvements,
          'A deterministic collision pass adjusted near-overlapping items to preserve the 0.5m walking-path buffer.',
        ];
      }
      return {
        items,
        verdict,
      };
    } catch {
      return {
        items: fallbackItems,
        verdict: fallbackDesignVerdict(fallbackItems),
      };
    }
  }

  async generateRecommendations(input: SpatialLayoutInput): Promise<SpatialRecommendation[]> {
    const existingNames = new Set(input.items.map((item) => normalizeName(item.name)));
    const fallbackNames = themeSpecificSuggestionNames(input.theme)
      .filter((element) => !existingNames.has(normalizeName(element)))
      .slice(0, 3);

    try {
      const response = await this.llmProviderService.generateJson<unknown>(
        [
          'Return JSON only: {"recommendations":[{"name":"string","reason":"string"}]}.',
          'Suggest missing theme-specific items only. Do not suggest duplicates.',
          `Theme: ${JSON.stringify(input.theme)}.`,
          `Current items: ${JSON.stringify(input.items.map((item) => item.name))}.`,
        ].join('\n'),
      );
      return normalizeRecommendations(response, fallbackNames, input.theme.name);
    } catch {
      return normalizeRecommendations([], fallbackNames, input.theme.name);
    }
  }

  async getDesignVerdict(input: SpatialLayoutInput): Promise<SpatialDesignVerdict> {
    try {
      const response = await this.llmProviderService.generateJson<unknown>(
        [
          'Return JSON only: {"score":number,"verdict":"string","strengths":["string"],"issues":["string"],"improvements":["string"]}.',
          'Judge the 3D layout quality, theme fit, circulation, overlaps, and missing anchors.',
          `Theme: ${JSON.stringify(input.theme)}.`,
          `Items: ${JSON.stringify(input.items)}.`,
        ].join('\n'),
      );
      return normalizeDesignVerdict(response);
    } catch {
      return fallbackDesignVerdict(input.items);
    }
  }
}

function fallbackDesignVerdict(items: SpaceItemInterface[]): SpatialDesignVerdict {
  return {
    score: items.length ? 68 : 35,
    verdict: items.length
      ? 'The layout is usable, with deterministic spacing applied while Gemini is unavailable.'
      : 'Add a few core items before requesting a full spatial analysis.',
    strengths: items.length ? ['Objects are kept inside the 10x10 meter room bounds.'] : [],
    issues: items.length ? ['AI qualitative analysis is unavailable, so this verdict uses local heuristics.'] : ['No items are available to analyze.'],
    improvements: ['Add theme-specific anchor objects, lighting, and a floor accent to improve the composition.'],
  };
}

function themeSpecificSuggestionNames(theme: SpatialLayoutInput['theme']): string[] {
  const themeName = normalizeName(`${theme.key ?? ''} ${theme.name}`);

  if (themeName.includes('cozy')) {
    return ['Warm Stand Lamp', 'Fleece Blanket'];
  }

  if (themeName.includes('cyberpunk')) {
    return ['Neon Sign', 'Metal Desk'];
  }

  return theme.keyElements;
}

function normalizeName(value: string): string {
  return value.trim().toLowerCase();
}
