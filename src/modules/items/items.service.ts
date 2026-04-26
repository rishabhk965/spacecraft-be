import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ItemEntity } from '../../database/entities/item.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpacesService } from '../spaces/spaces.service';
import { DefaultSpaceType } from './default-item-library';
import { CreateItemDto } from './dto/create-item.dto';
import { GenerateLayoutDto } from './dto/generate-layout.dto';
import { ItemResponseDto } from './dto/item-response.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ItemFactoryService } from './item-factory.service';
import { ItemLLMService } from './item-llm.service';
import { SpaceCompositionService } from './space-composition.service';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(ItemEntity)
    private readonly itemsRepository: Repository<ItemEntity>,
    @InjectRepository(SceneVersionEntity)
    private readonly sceneVersionsRepository: Repository<SceneVersionEntity>,
    private readonly spacesService: SpacesService,
    private readonly itemFactoryService: ItemFactoryService,
    private readonly itemLLMService: ItemLLMService,
    private readonly spaceCompositionService: SpaceCompositionService,
  ) {}

  async create(userId: string, dto: CreateItemDto): Promise<ItemResponseDto> {
    await this.spacesService.findOwned(dto.spaceId, userId);
    const item = await this.itemsRepository.save(
      this.itemsRepository.create({
        spaceId: dto.spaceId,
        type: dto.type,
        name: dto.name ?? null,
        category: dto.category,
        dimensions: dto.dimensions,
        position: dto.position,
        rotation: dto.rotation ?? { x: 0, y: 0, z: 0, unit: 'deg' },
        shapeType: dto.shapeType,
        renderMode: dto.renderMode,
        isInteractable: dto.isInteractable ?? true,
        meta: dto.meta ?? {},
      }),
    );

    return ItemResponseDto.fromEntity(item);
  }

  async createManyFromDefinitions(
    spaceId: string,
    userId: string,
    definitions: ItemDefinitionInterface[],
  ): Promise<ItemResponseDto[]> {
    await this.spacesService.findOwned(spaceId, userId);
    const items = definitions.map((definition) =>
      this.itemsRepository.create({
        spaceId,
        ...definition,
        name: definition.name ?? null,
      }),
    );
    const saved = await this.itemsRepository.save(items);
    return saved.map(ItemResponseDto.fromEntity);
  }

  async listBySpace(spaceId: string, userId: string): Promise<ItemResponseDto[]> {
    await this.spacesService.findOwned(spaceId, userId);
    const items = await this.findEntitiesBySpace(spaceId, userId);
    return items.map(ItemResponseDto.fromEntity);
  }

  async findEntitiesBySpace(spaceId: string, userId: string): Promise<ItemEntity[]> {
    await this.spacesService.findOwned(spaceId, userId);
    return this.itemsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
  }

  async update(id: string, userId: string, dto: UpdateItemDto): Promise<ItemResponseDto> {
    const item = await this.findOwnedItem(id, userId);
    const saved = await this.itemsRepository.save(
      this.itemsRepository.merge(item, {
        type: dto.type ?? item.type,
        name: dto.name ?? item.name,
        category: dto.category ?? item.category,
        dimensions: dto.dimensions ?? item.dimensions,
        position: dto.position ?? item.position,
        rotation: dto.rotation ?? item.rotation,
        shapeType: dto.shapeType ?? item.shapeType,
        renderMode: dto.renderMode ?? item.renderMode,
        isInteractable: dto.isInteractable ?? item.isInteractable,
        meta: dto.meta ?? item.meta,
      }),
    );
    return ItemResponseDto.fromEntity(saved);
  }

  async createDefaultItems(
    spaceId: string,
    userId: string,
    spaceType: DefaultSpaceType,
  ): Promise<ItemResponseDto[]> {
    const definitions = this.itemFactoryService.createDefaults(spaceType);
    return this.createManyFromDefinitions(spaceId, userId, definitions);
  }

  async generateLayout(
    spaceId: string,
    userId: string,
    dto: GenerateLayoutDto,
  ): Promise<ItemResponseDto[]> {
    const space = await this.spacesService.findOwned(spaceId, userId);
    const existingItems = await this.findEntitiesBySpace(spaceId, userId);
    const definitions = await this.itemLLMService.generateItems({
      space,
      prompt: dto.prompt,
      existingItems,
    });
    return this.createManyFromDefinitions(spaceId, userId, definitions);
  }

  async composeScene(spaceId: string, userId: string): Promise<SceneVersionEntity> {
    await this.spacesService.findOwned(spaceId, userId);
    const items = await this.findEntitiesBySpace(spaceId, userId);
    const sceneJson = this.spaceCompositionService.compose(items);
    return this.createSceneVersionFromSceneJson(spaceId, userId, sceneJson);
  }

  async createSceneVersionFromSceneJson(
    spaceId: string,
    userId: string,
    sceneJson: SceneJsonInterface,
  ): Promise<SceneVersionEntity> {
    await this.spacesService.findOwned(spaceId, userId);
    const latest = await this.sceneVersionsRepository.findOne({
      where: { spaceId },
      order: { versionNumber: 'DESC' },
    });

    return this.sceneVersionsRepository.save(
      this.sceneVersionsRepository.create({
        spaceId,
        versionNumber: (latest?.versionNumber ?? 0) + 1,
        source: 'ai',
        sceneJson,
        confidenceScore: sceneJson.room.layoutConfidence,
      }),
    );
  }

  private async findOwnedItem(id: string, userId: string): Promise<ItemEntity> {
    const item = await this.itemsRepository.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    await this.spacesService.findOwned(item.spaceId, userId);
    return item;
  }
}
