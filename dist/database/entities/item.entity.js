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
exports.ItemEntity = void 0;
const typeorm_1 = require("typeorm");
const space_entity_1 = require("./space.entity");
let ItemEntity = class ItemEntity {
    id;
    space;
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
};
exports.ItemEntity = ItemEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ItemEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => space_entity_1.SpaceEntity, (space) => space.itemEntities, { onDelete: 'CASCADE' }),
    __metadata("design:type", space_entity_1.SpaceEntity)
], ItemEntity.prototype, "space", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ItemEntity.prototype, "spaceId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ItemEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], ItemEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 60 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ItemEntity.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ItemEntity.prototype, "dimensions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ItemEntity.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: { x: 0, y: 0, z: 0, unit: 'deg' } }),
    __metadata("design:type", Object)
], ItemEntity.prototype, "rotation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "shapeType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], ItemEntity.prototype, "renderMode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ItemEntity.prototype, "isInteractable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], ItemEntity.prototype, "meta", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ItemEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ItemEntity.prototype, "updatedAt", void 0);
exports.ItemEntity = ItemEntity = __decorate([
    (0, typeorm_1.Entity)('items')
], ItemEntity);
//# sourceMappingURL=item.entity.js.map