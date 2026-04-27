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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const space_composition_service_1 = require("../items/space-composition.service");
const spaces_service_1 = require("../spaces/spaces.service");
const theme_engine_service_1 = require("../themes/theme-engine.service");
let SceneService = class SceneService {
    sceneVersionsRepository;
    spacesService;
    themeEngineService;
    spaceCompositionService;
    constructor(sceneVersionsRepository, spacesService, themeEngineService, spaceCompositionService) {
        this.sceneVersionsRepository = sceneVersionsRepository;
        this.spacesService = spacesService;
        this.themeEngineService = themeEngineService;
        this.spaceCompositionService = spaceCompositionService;
    }
    async latest(spaceId, userId) {
        await this.spacesService.findOwned(spaceId, userId);
        const sceneVersion = await this.sceneVersionsRepository.findOne({
            where: { spaceId },
            order: { versionNumber: 'DESC' },
        });
        if (!sceneVersion) {
            throw new common_1.NotFoundException('Scene has not been generated yet');
        }
        return sceneVersion;
    }
    async createVersion(spaceId, userId, dto) {
        await this.spacesService.findOwned(spaceId, userId);
        const versionNumber = await this.nextVersionNumber(spaceId);
        return this.sceneVersionsRepository.save(this.sceneVersionsRepository.create({
            spaceId,
            versionNumber,
            source: dto.source,
            sceneJson: dto.sceneJson,
            confidenceScore: dto.confidenceScore ?? 0,
        }));
    }
    async updateObject(spaceId, userId, objectId, dto) {
        const latest = await this.latest(spaceId, userId);
        const sceneJson = {
            ...latest.sceneJson,
            objects: latest.sceneJson.objects.map((object) => object.id === objectId
                ? {
                    ...object,
                    position: dto.position ?? object.position,
                    rotation: dto.rotation ?? object.rotation,
                    scale: dto.scale ?? object.scale,
                    material: dto.material ?? object.material,
                }
                : object),
        };
        return this.createVersion(spaceId, userId, {
            source: 'user-edit',
            sceneJson,
            confidenceScore: latest.confidenceScore,
        });
    }
    async applyTheme(spaceId, userId, dto) {
        const latest = await this.latest(spaceId, userId);
        const space = await this.spacesService.updateTheme(spaceId, userId, dto.themeId);
        const theme = await this.themeEngineService.getThemeById(space.themeId);
        const sceneJson = this.themeEngineService.applyTheme(this.spaceCompositionService.composeSpaceItems(space.items ?? [], theme.key), theme);
        return this.createVersion(spaceId, userId, {
            source: 'theme',
            sceneJson,
            confidenceScore: latest.confidenceScore,
        });
    }
    async nextVersionNumber(spaceId) {
        const latest = await this.sceneVersionsRepository.findOne({
            where: { spaceId },
            order: { versionNumber: 'DESC' },
        });
        return (latest?.versionNumber ?? 0) + 1;
    }
};
exports.SceneService = SceneService;
exports.SceneService = SceneService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(scene_version_entity_1.SceneVersionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        spaces_service_1.SpacesService,
        theme_engine_service_1.ThemeEngineService,
        space_composition_service_1.SpaceCompositionService])
], SceneService);
//# sourceMappingURL=scene.service.js.map