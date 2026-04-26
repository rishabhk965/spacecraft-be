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
exports.ItemsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const item_entity_1 = require("../../database/entities/item.entity");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const spaces_service_1 = require("../spaces/spaces.service");
const item_response_dto_1 = require("./dto/item-response.dto");
const item_factory_service_1 = require("./item-factory.service");
const item_llm_service_1 = require("./item-llm.service");
const space_composition_service_1 = require("./space-composition.service");
let ItemsService = class ItemsService {
    itemsRepository;
    sceneVersionsRepository;
    spacesService;
    itemFactoryService;
    itemLLMService;
    spaceCompositionService;
    constructor(itemsRepository, sceneVersionsRepository, spacesService, itemFactoryService, itemLLMService, spaceCompositionService) {
        this.itemsRepository = itemsRepository;
        this.sceneVersionsRepository = sceneVersionsRepository;
        this.spacesService = spacesService;
        this.itemFactoryService = itemFactoryService;
        this.itemLLMService = itemLLMService;
        this.spaceCompositionService = spaceCompositionService;
    }
    async create(userId, dto) {
        await this.spacesService.findOwned(dto.spaceId, userId);
        const item = await this.itemsRepository.save(this.itemsRepository.create({
            spaceId: dto.spaceId,
            type: dto.type,
            name: dto.name ?? null,
            category: dto.category,
            dimensions: dto.dimensions,
            position: dto.position,
            rotation: dto.rotation ?? { x: 0, y: 0, z: 0, unit: 'deg' },
            shapeType: dto.shapeType,
            renderMode: dto.renderMode,
            isInteractable: dto.isInteractable ?? true,
            meta: dto.meta ?? {},
        }));
        return item_response_dto_1.ItemResponseDto.fromEntity(item);
    }
    async createManyFromDefinitions(spaceId, userId, definitions) {
        await this.spacesService.findOwned(spaceId, userId);
        const items = definitions.map((definition) => this.itemsRepository.create({
            spaceId,
            ...definition,
            name: definition.name ?? null,
        }));
        const saved = await this.itemsRepository.save(items);
        return saved.map(item_response_dto_1.ItemResponseDto.fromEntity);
    }
    async listBySpace(spaceId, userId) {
        await this.spacesService.findOwned(spaceId, userId);
        const items = await this.findEntitiesBySpace(spaceId, userId);
        return items.map(item_response_dto_1.ItemResponseDto.fromEntity);
    }
    async findEntitiesBySpace(spaceId, userId) {
        await this.spacesService.findOwned(spaceId, userId);
        return this.itemsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
    }
    async update(id, userId, dto) {
        const item = await this.findOwnedItem(id, userId);
        const saved = await this.itemsRepository.save(this.itemsRepository.merge(item, {
            type: dto.type ?? item.type,
            name: dto.name ?? item.name,
            category: dto.category ?? item.category,
            dimensions: dto.dimensions ?? item.dimensions,
            position: dto.position ?? item.position,
            rotation: dto.rotation ?? item.rotation,
            shapeType: dto.shapeType ?? item.shapeType,
            renderMode: dto.renderMode ?? item.renderMode,
            isInteractable: dto.isInteractable ?? item.isInteractable,
            meta: dto.meta ?? item.meta,
        }));
        return item_response_dto_1.ItemResponseDto.fromEntity(saved);
    }
    async createDefaultItems(spaceId, userId, spaceType) {
        const definitions = this.itemFactoryService.createDefaults(spaceType);
        return this.createManyFromDefinitions(spaceId, userId, definitions);
    }
    async generateLayout(spaceId, userId, dto) {
        const space = await this.spacesService.findOwned(spaceId, userId);
        const existingItems = await this.findEntitiesBySpace(spaceId, userId);
        const definitions = await this.itemLLMService.generateItems({
            space,
            prompt: dto.prompt,
            existingItems,
        });
        return this.createManyFromDefinitions(spaceId, userId, definitions);
    }
    async composeScene(spaceId, userId) {
        await this.spacesService.findOwned(spaceId, userId);
        const items = await this.findEntitiesBySpace(spaceId, userId);
        const sceneJson = this.spaceCompositionService.compose(items);
        return this.createSceneVersionFromSceneJson(spaceId, userId, sceneJson);
    }
    async createSceneVersionFromSceneJson(spaceId, userId, sceneJson) {
        await this.spacesService.findOwned(spaceId, userId);
        const latest = await this.sceneVersionsRepository.findOne({
            where: { spaceId },
            order: { versionNumber: 'DESC' },
        });
        return this.sceneVersionsRepository.save(this.sceneVersionsRepository.create({
            spaceId,
            versionNumber: (latest?.versionNumber ?? 0) + 1,
            source: 'ai',
            sceneJson,
            confidenceScore: sceneJson.room.layoutConfidence,
        }));
    }
    async findOwnedItem(id, userId) {
        const item = await this.itemsRepository.findOne({ where: { id } });
        if (!item) {
            throw new common_1.NotFoundException('Item not found');
        }
        await this.spacesService.findOwned(item.spaceId, userId);
        return item;
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(item_entity_1.ItemEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(scene_version_entity_1.SceneVersionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        spaces_service_1.SpacesService,
        item_factory_service_1.ItemFactoryService,
        item_llm_service_1.ItemLLMService,
        space_composition_service_1.SpaceCompositionService])
], ItemsService);
//# sourceMappingURL=items.service.js.map