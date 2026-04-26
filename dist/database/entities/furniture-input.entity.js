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
exports.FurnitureInputEntity = void 0;
const typeorm_1 = require("typeorm");
const space_entity_1 = require("./space.entity");
let FurnitureInputEntity = class FurnitureInputEntity {
    id;
    space;
    spaceId;
    label;
    tags;
    source;
    createdAt;
};
exports.FurnitureInputEntity = FurnitureInputEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], FurnitureInputEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => space_entity_1.SpaceEntity, (space) => space.furnitureInputs, { onDelete: 'CASCADE' }),
    __metadata("design:type", space_entity_1.SpaceEntity)
], FurnitureInputEntity.prototype, "space", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], FurnitureInputEntity.prototype, "spaceId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], FurnitureInputEntity.prototype, "label", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: [] }),
    __metadata("design:type", Array)
], FurnitureInputEntity.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, default: 'user' }),
    __metadata("design:type", String)
], FurnitureInputEntity.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], FurnitureInputEntity.prototype, "createdAt", void 0);
exports.FurnitureInputEntity = FurnitureInputEntity = __decorate([
    (0, typeorm_1.Entity)('furniture_inputs')
], FurnitureInputEntity);
//# sourceMappingURL=furniture-input.entity.js.map