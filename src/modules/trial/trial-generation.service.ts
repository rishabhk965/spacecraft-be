import { Injectable } from '@nestjs/common';
import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { SpaceEntity } from '../../database/entities/space.entity';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
import { GenerateTrialSpaceDto } from './dto/generate-trial-space.dto';

export interface TrialRecommendation {
  id: string;
  instruction: string;
  reasoning: string;
  impact: 'low' | 'medium' | 'high';
  status: 'pending';
}

@Injectable()
export class TrialGenerationService {
  constructor(
    private readonly itemLLMService: ItemLLMService,
    private readonly spaceCompositionService: SpaceCompositionService,
    private readonly themeEngineService: ThemeEngineService,
  ) {}

  async generate(dto: GenerateTrialSpaceDto): Promise<{
    sceneJson: SceneJsonInterface;
    recommendations: TrialRecommendation[];
  }> {
    const description = dto.description?.trim() || 'An exploratory virtual space';
    const prompt = [description, ...(dto.items ?? []), ...(dto.imageNames ?? [])].filter(Boolean).join(', ');
    const definitions = await this.itemLLMService.generateItems({
      space: {
        id: 'trial-space',
        name: 'Explore Trial Space',
        description,
      } as SpaceEntity,
      prompt,
      existingItems: [],
    });
    const theme = dto.themeId ? await this.themeEngineService.getThemeById(dto.themeId) : null;
    const baseSceneJson = this.spaceCompositionService.composeDefinitions(definitions, theme?.key ?? dto.theme ?? null);
    const sceneJson = theme ? this.themeEngineService.applyTheme(baseSceneJson, theme) : baseSceneJson;

    return {
      sceneJson,
      recommendations: this.buildRecommendations(sceneJson, description, theme?.name ?? dto.theme),
    };
  }

  private buildRecommendations(
    sceneJson: SceneJsonInterface,
    description: string,
    theme?: string,
  ): TrialRecommendation[] {
    const objectLabels = sceneJson.objects.map((object) => object.label.toLowerCase());
    const hasLighting = objectLabels.some((label) => /lamp|light/.test(label));

    return [
      {
        id: 'trial-main-cluster',
        instruction: 'Create one main activity cluster',
        reasoning: `Group the strongest objects around the core intent: "${description}". This makes the layout easier to understand and edit later.`,
        impact: 'high',
        status: 'pending',
      },
      {
        id: 'trial-lighting',
        instruction: hasLighting ? 'Move lighting closer to the focal zone' : 'Add layered lighting',
        reasoning: hasLighting
          ? 'Lighting exists, but it should support the primary activity rather than float as a disconnected object.'
          : 'Lighting gives the generated scene depth, mood, and visual hierarchy.',
        impact: 'medium',
        status: 'pending',
      },
      {
        id: 'trial-theme-hierarchy',
        instruction: 'Use theme as visual hierarchy',
        reasoning: `Use ${theme ?? 'the selected theme'} to separate focal items from supporting items instead of coloring everything equally.`,
        impact: 'medium',
        status: 'pending',
      },
    ];
  }
}
