"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const item_interface_1 = require("../../../common/interfaces/item.interface");
class CreateItemDto {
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
}
exports.CreateItemDto = CreateItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'space-uuid' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "spaceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'office-chair' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], CreateItemDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Ergonomic office chair' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: item_interface_1.ITEM_CATEGORIES, example: 'furniture' }),
    (0, class_validator_1.IsIn)(item_interface_1.ITEM_CATEGORIES),
    __metadata("design:type", String)
], CreateItemDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { width: 0.5, height: 1, depth: 0.5, unit: 'm' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateItemDto.prototype, "dimensions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { x: 1, y: 0, z: -0.5, unit: 'm' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateItemDto.prototype, "position", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: { x: 0, y: 90, z: 0, unit: 'deg' } }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateItemDto.prototype, "rotation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: item_interface_1.ITEM_SHAPE_TYPES, example: 'box' }),
    (0, class_validator_1.IsIn)(item_interface_1.ITEM_SHAPE_TYPES),
    __metadata("design:type", String)
], CreateItemDto.prototype, "shapeType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: item_interface_1.ITEM_RENDER_MODES, example: 'primitive' }),
    (0, class_validator_1.IsIn)(item_interface_1.ITEM_RENDER_MODES),
    __metadata("design:type", String)
], CreateItemDto.prototype, "renderMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateItemDto.prototype, "isInteractable", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: { grouping: 'workspace-zone' } }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateItemDto.prototype, "meta", void 0);
//# sourceMappingURL=create-item.dto.js.map