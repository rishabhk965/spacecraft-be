import { Repository } from 'typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { ItemsService } from '../items/items.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { VisionModelPort } from './vision-model.port';
export declare const VISION_MODEL_PORT = "VISION_MODEL_PORT";
export declare class AiPipelineService {
    private readonly assetsRepository;
    private readonly furnitureInputsRepository;
    private readonly sceneVersionsRepository;
    private readonly visionModel;
    private readonly spacesService;
    private readonly itemsService;
    private readonly spaceCompositionService;
    constructor(assetsRepository: Repository<SpaceAssetEntity>, furnitureInputsRepository: Repository<FurnitureInputEntity>, sceneVersionsRepository: Repository<SceneVersionEntity>, visionModel: VisionModelPort, spacesService: SpacesService, itemsService: ItemsService, spaceCompositionService: SpaceCompositionService);
    processSpace(spaceId: string, userId: string): Promise<{
        jobId: string;
        sceneVersion: SceneVersionEntity;
    }>;
    getJobStatus(jobId: string): {
        jobId: string;
        status: 'completed';
    };
}
