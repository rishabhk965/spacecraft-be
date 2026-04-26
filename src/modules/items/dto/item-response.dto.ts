import { ItemEntity } from '../../../database/entities/item.entity';

export class ItemResponseDto {
  static fromEntity(item: ItemEntity): ItemResponseDto {
    return {
      id: item.id,
      spaceId: item.spaceId,
      type: item.type,
      name: item.name,
      category: item.category,
      dimensions: item.dimensions,
      position: item.position,
      rotation: item.rotation,
      shapeType: item.shapeType,
      renderMode: item.renderMode,
      isInteractable: item.isInteractable,
      meta: item.meta,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    };
  }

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
