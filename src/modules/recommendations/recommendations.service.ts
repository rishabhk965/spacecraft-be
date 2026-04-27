import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { SceneObjectCategory } from '../../common/interfaces/scene.interface';
import { RecommendationEntity } from '../../database/entities/recommendation.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
import { AiOrchestratorService } from '../ai/ai-orchestrator.service';
import { SceneService } from '../scene/scene.service';
import { SpacesService } from '../spaces/spaces.service';
import { ThemeEngineService } from '../themes/theme-engine.service';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectRepository(RecommendationEntity)
    private readonly recommendationsRepository: Repository<RecommendationEntity>,
    private readonly spacesService: SpacesService,
    private readonly sceneService: SceneService,
    private readonly themeEngineService: ThemeEngineService,
    private readonly aiOrchestratorService: AiOrchestratorService,
  ) {}

  async list(spaceId: string, userId: string): Promise<RecommendationEntity[]> {
    const space = await this.spacesService.findOwned(spaceId, userId);
    const existing = await this.recommendationsRepository.find({ where: { spaceId } });
    if (existing.length > 0) {
      return existing;
    }

    const latest = await this.sceneService.latest(spaceId, userId);
    return this.generate(spaceId, latest, space);
  }

  async accept(id: string, userId: string): Promise<RecommendationEntity> {
    const recommendation = await this.findOwnedRecommendation(id, userId);
    recommendation.status = 'accepted';
    const saved = await this.recommendationsRepository.save(recommendation);
    const latest = await this.sceneService.latest(recommendation.spaceId, userId);
    const category = String(recommendation.payload.category ?? 'decor') as SceneObjectCategory;
    const label = String(recommendation.payload.label ?? recommendation.instruction);

    await this.sceneService.createVersion(recommendation.spaceId, userId, {
      source: 'recommendation',
      sceneJson: {
        ...latest.sceneJson,
        objects: [
          ...latest.sceneJson.objects,
          {
            id: uuidv4(),
            category,
            label,
            position: { x: 1.5, y: 0, z: 1.2 },
            rotation: { x: 0, y: 0, z: 0 },
            scale: { x: 1, y: 1, z: 1 },
            material: { color: '#14B8A6', finish: 'matte' },
            confidence: 1,
            source: 'recommendation',
          },
        ],
        recommendationContext: {
          ...latest.sceneJson.recommendationContext,
          acceptedIds: [...latest.sceneJson.recommendationContext.acceptedIds, recommendation.id],
        },
      },
      confidenceScore: latest.confidenceScore,
    });
    return saved;
  }

  async reject(id: string, userId: string): Promise<RecommendationEntity> {
    const recommendation = await this.findOwnedRecommendation(id, userId);
    recommendation.status = 'rejected';
    return this.recommendationsRepository.save(recommendation);
  }

  private async generate(
    spaceId: string,
    sceneVersion: SceneVersionEntity,
    space: SpaceEntity,
  ): Promise<RecommendationEntity[]> {
    const theme = await this.themeEngineService.getThemeById(space.themeId);
    const existingCategories = new Set(sceneVersion.sceneJson.objects.map((object) => object.category));
    const aiRecommendations = await this.aiOrchestratorService.generateRecommendations({
      theme: {
        key: theme.key,
        name: theme.name,
        focus: theme.focus,
        keyElements: theme.keyElements,
        designSpecs: theme.designSpecs,
      },
      items: space.items ?? [],
    });
    const recommendations = aiRecommendations
      .map((element) => ({ label: element.name, reason: element.reason, category: this.categoryForThemeElement(element.name) }))
      .map((element) =>
        this.recommendationsRepository.create({
          spaceId,
          sceneVersionId: sceneVersion.id,
          instruction: `Add ${element.label.toLowerCase()}`,
          reasoning: element.reason,
          impact: 'medium',
          status: 'pending',
          payload: {
            action: 'add-object',
            category: element.category,
            label: element.label,
          },
        }),
      );

    if (!existingCategories.has('lamp')) {
      recommendations.push(
        this.recommendationsRepository.create({
          spaceId,
          sceneVersionId: sceneVersion.id,
          instruction: 'Add layered lighting near the main activity zone',
          reasoning: 'Lighting improves perceived depth and makes the redesigned room more usable.',
          impact: 'high',
          status: 'pending',
          payload: { action: 'add-object', category: 'lamp', label: 'Accent lamp' },
        }),
      );
    }

    return this.recommendationsRepository.save(recommendations);
  }

  private categoryForThemeElement(element: string): SceneObjectCategory {
    const value = element.toLowerCase();
    if (/lamp|light|led|bulb/.test(value)) return 'lamp';
    if (/rug|curtain|panel|cushion|knit/.test(value)) return 'rug';
    if (/plant|ivy/.test(value)) return 'plant';
    if (/bookshelf|shelf/.test(value)) return 'shelf';
    if (/decor|stone|brick|pipe|gadget|material/.test(value)) return 'decor';
    return 'decor';
  }

  private async findOwnedRecommendation(id: string, userId: string): Promise<RecommendationEntity> {
    const recommendation = await this.recommendationsRepository.findOne({ where: { id } });
    if (!recommendation) {
      throw new NotFoundException('Recommendation not found');
    }
    await this.spacesService.findOwned(recommendation.spaceId, userId);
    return recommendation;
  }
}
