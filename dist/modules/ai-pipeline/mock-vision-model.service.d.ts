import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { VisionModelPort } from './vision-model.port';
export declare class MockVisionModelService implements VisionModelPort {
    analyze(inputs: {
        assets: SpaceAssetEntity[];
        furnitureInputs: FurnitureInputEntity[];
    }): Promise<SceneJsonInterface>;
    private objectFromFurniture;
    private objectFromLabel;
}
