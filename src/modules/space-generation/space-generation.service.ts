import { Injectable } from '@nestjs/common';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { ImageUploadService } from '../image-upload/image-upload.service';
import { ItemsService } from '../items/items.service';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { SpaceVisionService } from '../space-vision/space-vision.service';
import { GenerateSpaceDto } from './dto/generate-space.dto';

@Injectable()
export class SpaceGenerationService {
  constructor(
    private readonly spacesService: SpacesService,
    private readonly imageUploadService: ImageUploadService,
    private readonly spaceVisionService: SpaceVisionService,
    private readonly itemsService: ItemsService,
    private readonly itemLLMService: ItemLLMService,
    private readonly spaceCompositionService: SpaceCompositionService,
  ) {}

  async generate(spaceId: string, userId: string, dto: GenerateSpaceDto): Promise<{
    vision: Awaited<ReturnType<SpaceVisionService['analyzeImages']>>;
    sceneVersion: SceneVersionEntity;
  }> {
    const space = await this.spacesService.findOwned(spaceId, userId);
    const images = await this.imageUploadService.findOwnedImages(spaceId, userId, dto.imageIds ?? []);
    const vision = await this.spaceVisionService.analyzeImages(images);
    const existingItems = await this.itemsService.findEntitiesBySpace(spaceId, userId);
    const prompt = [dto.description ?? space.description ?? space.name, ...(dto.items ?? []), vision.roomType, vision.theme]
      .filter(Boolean)
      .join(', ');

    const textDefinitions = await this.itemLLMService.generateItems({
      space,
      prompt,
      existingItems,
    });
    const definitions = this.mergeDefinitions([...vision.detectedItems, ...textDefinitions]);
    if (definitions.length > 0) {
      await this.itemsService.createManyFromDefinitions(spaceId, userId, definitions);
    }

    const allItems = await this.itemsService.findEntitiesBySpace(spaceId, userId);
    const sceneJson = this.spaceCompositionService.compose(allItems);
    const sceneVersion = await this.itemsService.createSceneVersionFromSceneJson(spaceId, userId, sceneJson);

    return { vision, sceneVersion };
  }

  private mergeDefinitions(definitions: Parameters<ItemsService['createManyFromDefinitions']>[2]) {
    const byType = new Map<string, (typeof definitions)[number]>();
    definitions.forEach((definition) => byType.set(definition.type, definition));
    return [...byType.values()];
  }
}
