import { ItemCategory, ItemDimensionsInterface, ItemMetaInterface, ItemPositionInterface, ItemRenderMode, ItemRotationInterface, ItemShapeType } from '../../common/interfaces/item.interface';
import { SpaceEntity } from './space.entity';
export declare class ItemEntity {
    id: string;
    space: SpaceEntity;
    spaceId: string;
    type: string;
    name: string | null;
    category: ItemCategory;
    dimensions: ItemDimensionsInterface;
    position: ItemPositionInterface;
    rotation: ItemRotationInterface;
    shapeType: ItemShapeType;
    renderMode: ItemRenderMode;
    isInteractable: boolean;
    meta: ItemMetaInterface;
    createdAt: Date;
    updatedAt: Date;
}
