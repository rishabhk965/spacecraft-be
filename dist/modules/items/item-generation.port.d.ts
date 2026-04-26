import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { ItemEntity } from '../../database/entities/item.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
export interface GenerateItemsInput {
    space: SpaceEntity;
    prompt?: string;
    existingItems: ItemEntity[];
}
export interface EnrichItemInput {
    label: string;
    prompt?: string;
}
export interface ItemGenerationPort {
    generateItems(input: GenerateItemsInput): Promise<ItemDefinitionInterface[]>;
    enrichItem(input: EnrichItemInput): Promise<ItemDefinitionInterface>;
}
