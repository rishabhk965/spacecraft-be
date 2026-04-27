import { Injectable } from '@nestjs/common';
import { SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { ImageUploadService } from '../image-upload/image-upload.service';
import { ItemsService } from '../items/items.service';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { SpaceVisionService } from '../space-vision/space-vision.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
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
    private readonly themeEngineService: ThemeEngineService,
  ) {}

  async generate(spaceId: string, userId: string, dto: GenerateSpaceDto): Promise<{
    vision: Awaited<ReturnType<SpaceVisionService['analyzeImages']>>;
    sceneVersion: SceneVersionEntity;
  }> {
    const space = await this.spacesService.findOwned(spaceId, userId);
    const images = await this.imageUploadService.findOwnedImages(spaceId, userId, dto.imageIds ?? []);
    const vision = await this.spaceVisionService.analyzeImages(images);
    const existingItems = await this.itemsService.findEntitiesBySpace(spaceId, userId);
    const theme = await this.themeEngineService.getThemeById(dto.themeId ?? space.themeId);
    const prompt = [dto.description ?? space.description ?? space.name, theme.name, theme.focus, ...(dto.items ?? []), vision.roomType, vision.theme]
      .filter(Boolean)
      .join(', ');

    const textDefinitions = await this.itemLLMService.generateItems({
      space,
      prompt,
      existingItems,
    });
    const definitions = this.mergeDefinitions([...vision.detectedItems, ...textDefinitions]);
    const canonicalItems = this.mergeSpaceItems([
      ...(space.items ?? []),
      ...(dto.items ?? []).map((name) => this.spaceItemFromName(name)),
      ...definitions.map((definition) => this.spaceItemFromName(definition.name ?? definition.type)),
    ]);
    const updatedSpace = await this.spacesService.updateItems(spaceId, userId, { items: canonicalItems });
    const sceneJson = this.themeEngineService.applyTheme(
      this.spaceCompositionService.composeSpaceItems(updatedSpace.items ?? [], theme.key),
      theme,
    );
    const sceneVersion = await this.itemsService.createSceneVersionFromSceneJson(spaceId, userId, sceneJson);

    return { vision, sceneVersion };
  }

  private mergeDefinitions(definitions: Parameters<ItemsService['createManyFromDefinitions']>[2]) {
    const byType = new Map<string, (typeof definitions)[number]>();
    definitions.forEach((definition) => byType.set(definition.type, definition));
    return [...byType.values()];
  }

  private mergeSpaceItems(items: SpaceItemInterface[]): SpaceItemInterface[] {
    const byName = new Map<string, SpaceItemInterface>();
    items.forEach((item) => {
      if (item.name.trim()) byName.set(item.name.trim().toLowerCase(), item);
    });
    return [...byName.values()];
  }

  private spaceItemFromName(name: string): SpaceItemInterface {
    return {
      name,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
    };
  }
}
