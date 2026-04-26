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
exports.SpaceAssetEntity = void 0;
const typeorm_1 = require("typeorm");
const space_entity_1 = require("./space.entity");
let SpaceAssetEntity = class SpaceAssetEntity {
    id;
    space;
    spaceId;
    assetType;
    storageKey;
    url;
    metadata;
    createdAt;
};
exports.SpaceAssetEntity = SpaceAssetEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SpaceAssetEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => space_entity_1.SpaceEntity, (space) => space.assets, { onDelete: 'CASCADE' }),
    __metadata("design:type", space_entity_1.SpaceEntity)
], SpaceAssetEntity.prototype, "space", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SpaceAssetEntity.prototype, "spaceId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], SpaceAssetEntity.prototype, "assetType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], SpaceAssetEntity.prototype, "storageKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000 }),
    __metadata("design:type", String)
], SpaceAssetEntity.prototype, "url", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], SpaceAssetEntity.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], SpaceAssetEntity.prototype, "createdAt", void 0);
exports.SpaceAssetEntity = SpaceAssetEntity = __decorate([
    (0, typeorm_1.Entity)('space_assets')
], SpaceAssetEntity);
//# sourceMappingURL=space-asset.entity.js.map