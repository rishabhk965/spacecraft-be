import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { DefaultSpaceType } from './default-item-library';
export declare class ItemFactoryService {
    createDefaults(spaceType: DefaultSpaceType): ItemDefinitionInterface[];
}
