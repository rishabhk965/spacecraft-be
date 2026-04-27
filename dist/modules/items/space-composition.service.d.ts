import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import { ItemEntity } from '../../database/entities/item.entity';
export declare class SpaceCompositionService {
    compose(items: ItemEntity[]): SceneJsonInterface;
    composeSpaceItems(items: SpaceItemInterface[], themeKey?: string | null): SceneJsonInterface;
    composeDefinitions(definitions: ItemDefinitionInterface[], themeKey?: string | null): SceneJsonInterface;
    private toSceneCategory;
}
