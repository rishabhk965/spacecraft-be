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
exports.SceneVersionEntity = void 0;
const typeorm_1 = require("typeorm");
const recommendation_entity_1 = require("./recommendation.entity");
const space_entity_1 = require("./space.entity");
let SceneVersionEntity = class SceneVersionEntity {
    id;
    space;
    spaceId;
    versionNumber;
    source;
    sceneJson;
    confidenceScore;
    recommendations;
    createdAt;
};
exports.SceneVersionEntity = SceneVersionEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SceneVersionEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => space_entity_1.SpaceEntity, (space) => space.sceneVersions, { onDelete: 'CASCADE' }),
    __metadata("design:type", space_entity_1.SpaceEntity)
], SceneVersionEntity.prototype, "space", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SceneVersionEntity.prototype, "spaceId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], SceneVersionEntity.prototype, "versionNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], SceneVersionEntity.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], SceneVersionEntity.prototype, "sceneJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 4, scale: 3, default: 0 }),
    __metadata("design:type", Number)
], SceneVersionEntity.prototype, "confidenceScore", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => recommendation_entity_1.RecommendationEntity, (recommendation) => recommendation.sceneVersion),
    __metadata("design:type", Array)
], SceneVersionEntity.prototype, "recommendations", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], SceneVersionEntity.prototype, "createdAt", void 0);
exports.SceneVersionEntity = SceneVersionEntity = __decorate([
    (0, typeorm_1.Entity)('scene_versions')
], SceneVersionEntity);
//# sourceMappingURL=scene-version.entity.js.map