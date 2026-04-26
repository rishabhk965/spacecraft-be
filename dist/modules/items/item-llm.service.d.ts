import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { EnrichItemInput, GenerateItemsInput, ItemGenerationPort } from './item-generation.port';
export declare class ItemLLMService implements ItemGenerationPort {
    generateItems(input: GenerateItemsInput): Promise<ItemDefinitionInterface[]>;
    enrichItem(input: EnrichItemInput): Promise<ItemDefinitionInterface>;
    normalizeDefinition(definition: Partial<ItemDefinitionInterface>): ItemDefinitionInterface;
    private definitionFromLabel;
}
