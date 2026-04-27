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
exports.RecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const recommendation_entity_1 = require("../../database/entities/recommendation.entity");
const ai_orchestrator_service_1 = require("../ai/ai-orchestrator.service");
const scene_service_1 = require("../scene/scene.service");
const spaces_service_1 = require("../spaces/spaces.service");
const theme_engine_service_1 = require("../themes/theme-engine.service");
let RecommendationsService = class RecommendationsService {
    recommendationsRepository;
    spacesService;
    sceneService;
    themeEngineService;
    aiOrchestratorService;
    constructor(recommendationsRepository, spacesService, sceneService, themeEngineService, aiOrchestratorService) {
        this.recommendationsRepository = recommendationsRepository;
        this.spacesService = spacesService;
        this.sceneService = sceneService;
        this.themeEngineService = themeEngineService;
        this.aiOrchestratorService = aiOrchestratorService;
    }
    async list(spaceId, userId) {
        const space = await this.spacesService.findOwned(spaceId, userId);
        const existing = await this.recommendationsRepository.find({ where: { spaceId } });
        if (existing.length > 0) {
            return existing;
        }
        const latest = await this.sceneService.latest(spaceId, userId);
        return this.generate(spaceId, latest, space);
    }
    async accept(id, userId) {
        const recommendation = await this.findOwnedRecommendation(id, userId);
        recommendation.status = 'accepted';
        const saved = await this.recommendationsRepository.save(recommendation);
        const latest = await this.sceneService.latest(recommendation.spaceId, userId);
        const category = String(recommendation.payload.category ?? 'decor');
        const label = String(recommendation.payload.label ?? recommendation.instruction);
        await this.sceneService.createVersion(recommendation.spaceId, userId, {
            source: 'recommendation',
            sceneJson: {
                ...latest.sceneJson,
                objects: [
                    ...latest.sceneJson.objects,
                    {
                        id: (0, uuid_1.v4)(),
                        category,
                        label,
                        position: { x: 1.5, y: 0, z: 1.2 },
                        rotation: { x: 0, y: 0, z: 0 },
                        scale: { x: 1, y: 1, z: 1 },
                        material: { color: '#14B8A6', finish: 'matte' },
                        confidence: 1,
                        source: 'recommendation',
                    },
                ],
                recommendationContext: {
                    ...latest.sceneJson.recommendationContext,
                    acceptedIds: [...latest.sceneJson.recommendationContext.acceptedIds, recommendation.id],
                },
            },
            confidenceScore: latest.confidenceScore,
        });
        return saved;
    }
    async reject(id, userId) {
        const recommendation = await this.findOwnedRecommendation(id, userId);
        recommendation.status = 'rejected';
        return this.recommendationsRepository.save(recommendation);
    }
    async generate(spaceId, sceneVersion, space) {
        const theme = await this.themeEngineService.getThemeById(space.themeId);
        const existingCategories = new Set(sceneVersion.sceneJson.objects.map((object) => object.category));
        const aiRecommendations = await this.aiOrchestratorService.generateRecommendations({
            theme: {
                key: theme.key,
                name: theme.name,
                focus: theme.focus,
                keyElements: theme.keyElements,
                designSpecs: theme.designSpecs,
            },
            items: space.items ?? [],
        });
        const recommendations = aiRecommendations
            .map((element) => ({ label: element.name, reason: element.reason, category: this.categoryForThemeElement(element.name) }))
            .map((element) => this.recommendationsRepository.create({
            spaceId,
            sceneVersionId: sceneVersion.id,
            instruction: `Add ${element.label.toLowerCase()}`,
            reasoning: element.reason,
            impact: 'medium',
            status: 'pending',
            payload: {
                action: 'add-object',
                category: element.category,
                label: element.label,
            },
        }));
        if (!existingCategories.has('lamp')) {
            recommendations.push(this.recommendationsRepository.create({
                spaceId,
                sceneVersionId: sceneVersion.id,
                instruction: 'Add layered lighting near the main activity zone',
                reasoning: 'Lighting improves perceived depth and makes the redesigned room more usable.',
                impact: 'high',
                status: 'pending',
                payload: { action: 'add-object', category: 'lamp', label: 'Accent lamp' },
            }));
        }
        return this.recommendationsRepository.save(recommendations);
    }
    categoryForThemeElement(element) {
        const value = element.toLowerCase();
        if (/lamp|light|led|bulb/.test(value))
            return 'lamp';
        if (/rug|curtain|panel|cushion|knit/.test(value))
            return 'rug';
        if (/plant|ivy/.test(value))
            return 'plant';
        if (/bookshelf|shelf/.test(value))
            return 'shelf';
        if (/decor|stone|brick|pipe|gadget|material/.test(value))
            return 'decor';
        return 'decor';
    }
    async findOwnedRecommendation(id, userId) {
        const recommendation = await this.recommendationsRepository.findOne({ where: { id } });
        if (!recommendation) {
            throw new common_1.NotFoundException('Recommendation not found');
        }
        await this.spacesService.findOwned(recommendation.spaceId, userId);
        return recommendation;
    }
};
exports.RecommendationsService = RecommendationsService;
exports.RecommendationsService = RecommendationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(recommendation_entity_1.RecommendationEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        spaces_service_1.SpacesService,
        scene_service_1.SceneService,
        theme_engine_service_1.ThemeEngineService,
        ai_orchestrator_service_1.AiOrchestratorService])
], RecommendationsService);
//# sourceMappingURL=recommendations.service.js.map