import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { ImageUploadService } from '../image-upload/image-upload.service';
import { ItemsService } from '../items/items.service';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { SpaceVisionService } from '../space-vision/space-vision.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
import { GenerateSpaceDto } from './dto/generate-space.dto';
export declare class SpaceGenerationService {
    private readonly spacesService;
    private readonly imageUploadService;
    private readonly spaceVisionService;
    private readonly itemsService;
    private readonly itemLLMService;
    private readonly spaceCompositionService;
    private readonly themeEngineService;
    constructor(spacesService: SpacesService, imageUploadService: ImageUploadService, spaceVisionService: SpaceVisionService, itemsService: ItemsService, itemLLMService: ItemLLMService, spaceCompositionService: SpaceCompositionService, themeEngineService: ThemeEngineService);
    generate(spaceId: string, userId: string, dto: GenerateSpaceDto): Promise<{
        vision: Awaited<ReturnType<SpaceVisionService['analyzeImages']>>;
        sceneVersion: SceneVersionEntity;
    }>;
    private mergeDefinitions;
    private mergeSpaceItems;
    private spaceItemFromName;
}
