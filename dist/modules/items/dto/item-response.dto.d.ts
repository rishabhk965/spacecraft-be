import { ItemEntity } from '../../../database/entities/item.entity';
export declare class ItemResponseDto {
    static fromEntity(item: ItemEntity): ItemResponseDto;
    id: string;
    spaceId: string;
    type: string;
    name: string | null;
    category: ItemEntity['category'];
    dimensions: ItemEntity['dimensions'];
    position: ItemEntity['position'];
    rotation: ItemEntity['rotation'];
    shapeType: ItemEntity['shapeType'];
    renderMode: ItemEntity['renderMode'];
    isInteractable: boolean;
    meta: ItemEntity['meta'];
    createdAt: Date;
    updatedAt: Date;
}
