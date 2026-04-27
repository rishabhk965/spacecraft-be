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
exports.SpacesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const furniture_input_entity_1 = require("../../database/entities/furniture-input.entity");
const space_entity_1 = require("../../database/entities/space.entity");
const ai_orchestrator_service_1 = require("../ai/ai-orchestrator.service");
const billing_service_1 = require("../billing/billing.service");
const themes_service_1 = require("../themes/themes.service");
let SpacesService = class SpacesService {
    spacesRepository;
    furnitureInputsRepository;
    billingService;
    themesService;
    aiOrchestratorService;
    constructor(spacesRepository, furnitureInputsRepository, billingService, themesService, aiOrchestratorService) {
        this.spacesRepository = spacesRepository;
        this.furnitureInputsRepository = furnitureInputsRepository;
        this.billingService = billingService;
        this.themesService = themesService;
        this.aiOrchestratorService = aiOrchestratorService;
    }
    async create(userId, dto) {
        const existingCount = await this.spacesRepository.count({ where: { userId } });
        await this.billingService.assertCanCreateSpace(userId, existingCount);
        const theme = await this.themesService.findById(dto.themeId);
        const items = await this.beautifyItems(theme, this.normalizeSpaceItems(dto.items ?? []));
        const space = await this.spacesRepository.save(this.spacesRepository.create({
            userId,
            themeId: theme.id,
            activeThemeKey: theme.key,
            name: dto.name,
            description: dto.description ?? null,
            items,
        }));
        return this.findOwned(space.id, userId);
    }
    async list(userId) {
        return this.spacesRepository.find({
            where: { userId },
            relations: ['theme'],
            order: { updatedAt: 'DESC' },
        });
    }
    async findOwned(spaceId, userId) {
        const space = await this.spacesRepository.findOne({
            where: { id: spaceId, userId },
            relations: ['theme'],
        });
        if (!space) {
            throw new common_1.NotFoundException('Space not found');
        }
        return space;
    }
    async updateTheme(spaceId, userId, themeId) {
        const space = await this.findOwned(spaceId, userId);
        const theme = await this.themesService.findById(themeId);
        space.themeId = theme.id;
        space.theme = theme;
        space.activeThemeKey = theme.key;
        space.items = await this.beautifyItems(theme, space.items ?? []);
        await this.spacesRepository.save(space);
        return this.findOwned(spaceId, userId);
    }
    async updateItems(spaceId, userId, dto) {
        const space = await this.findOwned(spaceId, userId);
        space.items = await this.beautifyItems(space.theme, this.normalizeSpaceItems(dto.items));
        await this.spacesRepository.save(space);
        return this.findOwned(spaceId, userId);
    }
    async generateAiDesign(spaceId, userId, dto) {
        const space = await this.findOwned(spaceId, userId);
        const theme = await this.themesService.findById(space.themeId);
        const currentItems = this.normalizeSpaceItems(dto.currentItems ?? space.items ?? []);
        const spatialTheme = this.toSpatialTheme(theme);
        const recommendations = await this.aiOrchestratorService.generateRecommendations({ theme: spatialTheme, items: currentItems });
        const itemsForLayout = this.normalizeSpaceItems([
            ...currentItems,
            ...recommendations.map((recommendation) => recommendationToSpaceItem(recommendation.name)),
        ]);
        const [beautified, verdict] = await Promise.all([
            this.aiOrchestratorService.beautifySpace({ theme: spatialTheme, items: itemsForLayout }),
            this.aiOrchestratorService.getDesignVerdict({ theme: spatialTheme, items: itemsForLayout }),
        ]);
        return {
            verdict: verdict.verdict,
            score: verdict.score,
            strengths: verdict.strengths,
            issues: verdict.issues,
            improvements: [...verdict.improvements, ...beautified.verdict.improvements],
            recommendations,
            layout: beautified.items.map((item) => ({
                name: item.name,
                coords: item.position,
                rotation: item.rotation,
                dimensions: item.dimensions ?? { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' },
                shapeType: item.shapeType ?? 'box',
                material: item.material,
                mass: item.mass ?? 1,
                isDraggable: item.isDraggable ?? true,
                collision: item.collision ?? { buffer: 0.5, adjusted: false, overlapsResolved: 0 },
            })),
        };
    }
    async addFurnitureInput(spaceId, userId, dto) {
        await this.findOwned(spaceId, userId);
        return this.furnitureInputsRepository.save(this.furnitureInputsRepository.create({
            spaceId,
            label: dto.label,
            tags: dto.tags ?? [],
            source: 'user',
        }));
    }
    async listFurnitureInputs(spaceId, userId) {
        await this.findOwned(spaceId, userId);
        return this.furnitureInputsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
    }
    normalizeSpaceItems(items) {
        const byName = new Map();
        items.forEach((item) => {
            const name = item.name?.trim();
            if (!name)
                return;
            byName.set(name.toLowerCase(), {
                name,
                position: normalizeVector(item.position),
                rotation: normalizeVector(item.rotation),
                shapeType: item.shapeType,
                dimensions: item.dimensions,
                material: item.material,
                mass: item.mass,
                isDraggable: item.isDraggable,
                collision: item.collision,
                confidence: item.confidence,
                ai: item.ai,
            });
        });
        return [...byName.values()];
    }
    async beautifyItems(theme, items) {
        if (!items.length)
            return [];
        const result = await this.aiOrchestratorService.beautifySpace({
            theme: this.toSpatialTheme(theme),
            items,
        });
        return result.items;
    }
    toSpatialTheme(theme) {
        return {
            key: theme.key,
            name: theme.name,
            focus: theme.focus,
            keyElements: theme.keyElements,
            designSpecs: theme.designSpecs,
        };
    }
};
exports.SpacesService = SpacesService;
exports.SpacesService = SpacesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(space_entity_1.SpaceEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(furniture_input_entity_1.FurnitureInputEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        billing_service_1.BillingService,
        themes_service_1.ThemesService,
        ai_orchestrator_service_1.AiOrchestratorService])
], SpacesService);
function normalizeVector(value) {
    return [0, 1, 2].map((index) => {
        const coordinate = value?.[index];
        return typeof coordinate === 'number' && Number.isFinite(coordinate) ? coordinate : 0;
    });
}
function recommendationToSpaceItem(name) {
    return {
        name,
        position: [0, 0, 0],
        rotation: [0, 0, 0],
    };
}
//# sourceMappingURL=spaces.service.js.map