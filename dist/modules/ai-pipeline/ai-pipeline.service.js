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
exports.AiPipelineService = exports.VISION_MODEL_PORT = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const furniture_input_entity_1 = require("../../database/entities/furniture-input.entity");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const space_asset_entity_1 = require("../../database/entities/space-asset.entity");
const items_service_1 = require("../items/items.service");
const space_composition_service_1 = require("../items/space-composition.service");
const spaces_service_1 = require("../spaces/spaces.service");
exports.VISION_MODEL_PORT = 'VISION_MODEL_PORT';
let AiPipelineService = class AiPipelineService {
    assetsRepository;
    furnitureInputsRepository;
    sceneVersionsRepository;
    visionModel;
    spacesService;
    itemsService;
    spaceCompositionService;
    constructor(assetsRepository, furnitureInputsRepository, sceneVersionsRepository, visionModel, spacesService, itemsService, spaceCompositionService) {
        this.assetsRepository = assetsRepository;
        this.furnitureInputsRepository = furnitureInputsRepository;
        this.sceneVersionsRepository = sceneVersionsRepository;
        this.visionModel = visionModel;
        this.spacesService = spacesService;
        this.itemsService = itemsService;
        this.spaceCompositionService = spaceCompositionService;
    }
    async processSpace(spaceId, userId) {
        await this.spacesService.findOwned(spaceId, userId);
        const [assets, furnitureInputs, items] = await Promise.all([
            this.assetsRepository.find({ where: { spaceId } }),
            this.furnitureInputsRepository.find({ where: { spaceId } }),
            this.itemsService.findEntitiesBySpace(spaceId, userId),
        ]);
        const sceneJson = items.length > 0
            ? this.spaceCompositionService.compose(items)
            : await this.visionModel.analyze({ assets, furnitureInputs });
        const latest = await this.sceneVersionsRepository.findOne({
            where: { spaceId },
            order: { versionNumber: 'DESC' },
        });
        const sceneVersion = await this.sceneVersionsRepository.save(this.sceneVersionsRepository.create({
            spaceId,
            versionNumber: (latest?.versionNumber ?? 0) + 1,
            source: 'ai',
            sceneJson,
            confidenceScore: sceneJson.room.layoutConfidence,
        }));
        return {
            jobId: `process-${sceneVersion.id}`,
            sceneVersion,
        };
    }
    getJobStatus(jobId) {
        return { jobId, status: 'completed' };
    }
};
exports.AiPipelineService = AiPipelineService;
exports.AiPipelineService = AiPipelineService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(space_asset_entity_1.SpaceAssetEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(furniture_input_entity_1.FurnitureInputEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(scene_version_entity_1.SceneVersionEntity)),
    __param(3, (0, common_1.Inject)(exports.VISION_MODEL_PORT)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository, Object, spaces_service_1.SpacesService,
        items_service_1.ItemsService,
        space_composition_service_1.SpaceCompositionService])
], AiPipelineService);
//# sourceMappingURL=ai-pipeline.service.js.map