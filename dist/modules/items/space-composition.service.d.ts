import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ItemEntity } from '../../database/entities/item.entity';
export declare class SpaceCompositionService {
    compose(items: ItemEntity[]): SceneJsonInterface;
    private toSceneCategory;
}
