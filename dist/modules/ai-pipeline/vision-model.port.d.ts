import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
export interface VisionModelPort {
    analyze(inputs: {
        assets: SpaceAssetEntity[];
        furnitureInputs: FurnitureInputEntity[];
    }): Promise<SceneJsonInterface>;
}
