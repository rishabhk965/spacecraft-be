import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiDesignInsightInterface, SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
import { AiOrchestratorService } from '../ai/ai-orchestrator.service';
import { SpatialThemeInput } from '../ai/spatial-engine.types';
import { BillingService } from '../billing/billing.service';
import { ThemesService } from '../themes/themes.service';
import { CreateFurnitureInputDto } from './dto/create-furniture-input.dto';
import { CreateSpaceDto } from './dto/create-space.dto';
import { GenerateAiDesignDto } from './dto/generate-ai-design.dto';
import { UpdateSpaceItemsDto } from './dto/update-space-items.dto';

@Injectable()
export class SpacesService {
  constructor(
    @InjectRepository(SpaceEntity)
    private readonly spacesRepository: Repository<SpaceEntity>,
    @InjectRepository(FurnitureInputEntity)
    private readonly furnitureInputsRepository: Repository<FurnitureInputEntity>,
    private readonly billingService: BillingService,
    private readonly themesService: ThemesService,
    private readonly aiOrchestratorService: AiOrchestratorService,
  ) {}

  async create(userId: string, dto: CreateSpaceDto): Promise<SpaceEntity> {
    const existingCount = await this.spacesRepository.count({ where: { userId } });
    await this.billingService.assertCanCreateSpace(userId, existingCount);
    const theme = await this.themesService.findById(dto.themeId);

    const items = await this.beautifyItems(theme, this.normalizeSpaceItems(dto.items ?? []));
    const space = await this.spacesRepository.save(
      this.spacesRepository.create({
        userId,
        themeId: theme.id,
        activeThemeKey: theme.key,
        name: dto.name,
        description: dto.description ?? null,
        items,
      }),
    );
    return this.findOwned(space.id, userId);
  }

  async list(userId: string): Promise<SpaceEntity[]> {
    return this.spacesRepository.find({
      where: { userId },
      relations: ['theme'],
      order: { updatedAt: 'DESC' },
    });
  }

  async findOwned(spaceId: string, userId: string): Promise<SpaceEntity> {
    const space = await this.spacesRepository.findOne({
      where: { id: spaceId, userId },
      relations: ['theme'],
    });
    if (!space) {
      throw new NotFoundException('Space not found');
    }
    return space;
  }

  async updateTheme(spaceId: string, userId: string, themeId: string): Promise<SpaceEntity> {
    const space = await this.findOwned(spaceId, userId);
    const theme = await this.themesService.findById(themeId);
    space.themeId = theme.id;
    space.theme = theme;
    space.activeThemeKey = theme.key;
    space.items = await this.beautifyItems(theme, space.items ?? []);
    await this.spacesRepository.save(space);
    return this.findOwned(spaceId, userId);
  }

  async updateItems(spaceId: string, userId: string, dto: UpdateSpaceItemsDto): Promise<SpaceEntity> {
    const space = await this.findOwned(spaceId, userId);
    space.items = await this.beautifyItems(space.theme, this.normalizeSpaceItems(dto.items));
    await this.spacesRepository.save(space);
    return this.findOwned(spaceId, userId);
  }

  async generateAiDesign(
    spaceId: string,
    userId: string,
    dto: GenerateAiDesignDto,
  ): Promise<AiDesignInsightInterface> {
    const space = await this.findOwned(spaceId, userId);
    const theme = await this.themesService.findById(space.themeId);

    const currentItems = this.normalizeSpaceItems(dto.currentItems ?? space.items ?? []);
    const spatialTheme = this.toSpatialTheme(theme);
    const recommendations = await this.aiOrchestratorService.generateRecommendations({ theme: spatialTheme, items: currentItems });
    const itemsForLayout = this.normalizeSpaceItems([
      ...currentItems,
      ...recommendations.map((recommendation) => recommendationToSpaceItem(recommendation.name)),
    ]);
    const [beautified, verdict] = await Promise.all([
      this.aiOrchestratorService.beautifySpace({ theme: spatialTheme, items: itemsForLayout }),
      this.aiOrchestratorService.getDesignVerdict({ theme: spatialTheme, items: itemsForLayout }),
    ]);

    return {
      verdict: verdict.verdict,
      score: verdict.score,
      strengths: verdict.strengths,
      issues: verdict.issues,
      improvements: [...verdict.improvements, ...beautified.verdict.improvements],
      recommendations,
      layout: beautified.items.map((item) => ({
        name: item.name,
        coords: item.position,
        rotation: item.rotation,
        dimensions: item.dimensions ?? { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' },
        shapeType: item.shapeType ?? 'box',
        material: item.material,
        mass: item.mass ?? 1,
        isDraggable: item.isDraggable ?? true,
        collision: item.collision ?? { buffer: 0.5, adjusted: false, overlapsResolved: 0 },
      })),
    };
  }

  async addFurnitureInput(
    spaceId: string,
    userId: string,
    dto: CreateFurnitureInputDto,
  ): Promise<FurnitureInputEntity> {
    await this.findOwned(spaceId, userId);
    return this.furnitureInputsRepository.save(
      this.furnitureInputsRepository.create({
        spaceId,
        label: dto.label,
        tags: dto.tags ?? [],
        source: 'user',
      }),
    );
  }

  async listFurnitureInputs(spaceId: string, userId: string): Promise<FurnitureInputEntity[]> {
    await this.findOwned(spaceId, userId);
    return this.furnitureInputsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
  }

  private normalizeSpaceItems(items: SpaceItemInterface[]): SpaceItemInterface[] {
    const byName = new Map<string, SpaceItemInterface>();

    items.forEach((item) => {
      const name = item.name?.trim();
      if (!name) return;
      byName.set(name.toLowerCase(), {
        name,
        position: normalizeVector(item.position),
        rotation: normalizeVector(item.rotation),
        shapeType: item.shapeType,
        dimensions: item.dimensions,
        material: item.material,
        mass: item.mass,
        isDraggable: item.isDraggable,
        collision: item.collision,
        confidence: item.confidence,
        ai: item.ai,
      });
    });

    return [...byName.values()];
  }

  private async beautifyItems(theme: SpaceEntity['theme'], items: SpaceItemInterface[]): Promise<SpaceItemInterface[]> {
    if (!items.length) return [];
    const result = await this.aiOrchestratorService.beautifySpace({
      theme: this.toSpatialTheme(theme),
      items,
    });
    return result.items;
  }

  private toSpatialTheme(theme: SpaceEntity['theme']): SpatialThemeInput {
    return {
      key: theme.key,
      name: theme.name,
      focus: theme.focus,
      keyElements: theme.keyElements,
      designSpecs: theme.designSpecs,
    };
  }
}

function normalizeVector(value: SpaceItemInterface['position']): SpaceItemInterface['position'] {
  return [0, 1, 2].map((index) => {
    const coordinate = value?.[index];
    return typeof coordinate === 'number' && Number.isFinite(coordinate) ? coordinate : 0;
  }) as SpaceItemInterface['position'];
}

function recommendationToSpaceItem(name: string): SpaceItemInterface {
  return {
    name,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
  };
}
