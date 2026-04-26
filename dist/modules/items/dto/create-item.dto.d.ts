import { ItemCategory, ItemDimensionsInterface, ItemMetaInterface, ItemPositionInterface, ItemRenderMode, ItemRotationInterface, ItemShapeType } from '../../../common/interfaces/item.interface';
export declare class CreateItemDto {
    spaceId: string;
    type: string;
    name?: string;
    category: ItemCategory;
    dimensions: ItemDimensionsInterface;
    position: ItemPositionInterface;
    rotation?: ItemRotationInterface;
    shapeType: ItemShapeType;
    renderMode: ItemRenderMode;
    isInteractable?: boolean;
    meta?: ItemMetaInterface;
}
