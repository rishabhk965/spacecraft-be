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
exports.SpaceEntity = void 0;
const typeorm_1 = require("typeorm");
const furniture_input_entity_1 = require("./furniture-input.entity");
const item_entity_1 = require("./item.entity");
const recommendation_entity_1 = require("./recommendation.entity");
const scene_version_entity_1 = require("./scene-version.entity");
const space_asset_entity_1 = require("./space-asset.entity");
const theme_entity_1 = require("./theme.entity");
const user_entity_1 = require("./user.entity");
let SpaceEntity = class SpaceEntity {
    id;
    user;
    userId;
    name;
    description;
    theme;
    themeId;
    activeThemeKey;
    items;
    assets;
    furnitureInputs;
    itemEntities;
    sceneVersions;
    recommendations;
    createdAt;
    updatedAt;
};
exports.SpaceEntity = SpaceEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SpaceEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.UserEntity, (user) => user.spaces, { onDelete: 'CASCADE' }),
    __metadata("design:type", user_entity_1.UserEntity)
], SpaceEntity.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SpaceEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], SpaceEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SpaceEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => theme_entity_1.ThemeEntity, (theme) => theme.spaces, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'themeId' }),
    __metadata("design:type", theme_entity_1.ThemeEntity)
], SpaceEntity.prototype, "theme", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SpaceEntity.prototype, "themeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 60, nullable: true }),
    __metadata("design:type", Object)
], SpaceEntity.prototype, "activeThemeKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: () => "'[]'::jsonb" }),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "items", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => space_asset_entity_1.SpaceAssetEntity, (asset) => asset.space),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "assets", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => furniture_input_entity_1.FurnitureInputEntity, (input) => input.space),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "furnitureInputs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => item_entity_1.ItemEntity, (item) => item.space),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "itemEntities", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => scene_version_entity_1.SceneVersionEntity, (sceneVersion) => sceneVersion.space),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "sceneVersions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => recommendation_entity_1.RecommendationEntity, (recommendation) => recommendation.space),
    __metadata("design:type", Array)
], SpaceEntity.prototype, "recommendations", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], SpaceEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], SpaceEntity.prototype, "updatedAt", void 0);
exports.SpaceEntity = SpaceEntity = __decorate([
    (0, typeorm_1.Entity)('spaces')
], SpaceEntity);
//# sourceMappingURL=space.entity.js.map