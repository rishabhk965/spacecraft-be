"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemResponseDto = void 0;
class ItemResponseDto {
    static fromEntity(item) {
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
    id;
    spaceId;
    type;
    name;
    category;
    dimensions;
    position;
    rotation;
    shapeType;
    renderMode;
    isInteractable;
    meta;
    createdAt;
    updatedAt;
}
exports.ItemResponseDto = ItemResponseDto;
//# sourceMappingURL=item-response.dto.js.map