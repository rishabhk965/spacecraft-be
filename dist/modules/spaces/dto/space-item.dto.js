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
exports.SpaceItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SpaceItemDto {
    name;
    position;
    rotation;
    shapeType;
    dimensions;
    material;
    mass;
    isDraggable;
    confidence;
    ai;
    collision;
}
exports.SpaceItemDto = SpaceItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Warm Stand Lamp' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], SpaceItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: [1.2, 0, -0.8], minItems: 3, maxItems: 3 }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(3),
    (0, class_validator_1.ArrayMaxSize)(3),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], SpaceItemDto.prototype, "position", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: [0, 0.4, 0], minItems: 3, maxItems: 3 }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(3),
    (0, class_validator_1.ArrayMaxSize)(3),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], SpaceItemDto.prototype, "rotation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'cylinder', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['box', 'cylinder', 'sphere']),
    __metadata("design:type", Object)
], SpaceItemDto.prototype, "shapeType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { width: 0.3, height: 1.4, depth: 0.3, unit: 'm' }, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SpaceItemDto.prototype, "dimensions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { color: '#94A3B8', finish: 'matte' }, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SpaceItemDto.prototype, "material", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SpaceItemDto.prototype, "mass", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SpaceItemDto.prototype, "isDraggable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.82, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], SpaceItemDto.prototype, "confidence", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { provider: 'gemini', promptVersion: 'spatial-engine-v1' }, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SpaceItemDto.prototype, "ai", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { buffer: 0.5, adjusted: false, overlapsResolved: 0 }, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SpaceItemDto.prototype, "collision", void 0);
//# sourceMappingURL=space-item.dto.js.map