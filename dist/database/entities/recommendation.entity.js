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
exports.RecommendationEntity = void 0;
const typeorm_1 = require("typeorm");
const scene_version_entity_1 = require("./scene-version.entity");
const space_entity_1 = require("./space.entity");
let RecommendationEntity = class RecommendationEntity {
    id;
    space;
    spaceId;
    sceneVersion;
    sceneVersionId;
    instruction;
    reasoning;
    impact;
    status;
    payload;
    createdAt;
    updatedAt;
};
exports.RecommendationEntity = RecommendationEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => space_entity_1.SpaceEntity, (space) => space.recommendations, { onDelete: 'CASCADE' }),
    __metadata("design:type", space_entity_1.SpaceEntity)
], RecommendationEntity.prototype, "space", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "spaceId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => scene_version_entity_1.SceneVersionEntity, (sceneVersion) => sceneVersion.recommendations, {
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", scene_version_entity_1.SceneVersionEntity)
], RecommendationEntity.prototype, "sceneVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "sceneVersionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 240 }),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "instruction", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "reasoning", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "impact", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, default: 'pending' }),
    __metadata("design:type", String)
], RecommendationEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], RecommendationEntity.prototype, "payload", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], RecommendationEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], RecommendationEntity.prototype, "updatedAt", void 0);
exports.RecommendationEntity = RecommendationEntity = __decorate([
    (0, typeorm_1.Entity)('recommendations')
], RecommendationEntity);
//# sourceMappingURL=recommendation.entity.js.map