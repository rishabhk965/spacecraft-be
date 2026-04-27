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
exports.SpaceGenerationService = void 0;
const common_1 = require("@nestjs/common");
const image_upload_service_1 = require("../image-upload/image-upload.service");
const items_service_1 = require("../items/items.service");
const item_llm_service_1 = require("../items/item-llm.service");
const space_composition_service_1 = require("../items/space-composition.service");
const spaces_service_1 = require("../spaces/spaces.service");
const space_vision_service_1 = require("../space-vision/space-vision.service");
const theme_engine_service_1 = require("../themes/theme-engine.service");
let SpaceGenerationService = class SpaceGenerationService {
    spacesService;
    imageUploadService;
    spaceVisionService;
    itemsService;
    itemLLMService;
    spaceCompositionService;
    themeEngineService;
    constructor(spacesService, imageUploadService, spaceVisionService, itemsService, itemLLMService, spaceCompositionService, themeEngineService) {
        this.spacesService = spacesService;
        this.imageUploadService = imageUploadService;
        this.spaceVisionService = spaceVisionService;
        this.itemsService = itemsService;
        this.itemLLMService = itemLLMService;
        this.spaceCompositionService = spaceCompositionService;
        this.themeEngineService = themeEngineService;
    }
    async generate(spaceId, userId, dto) {
        const space = await this.spacesService.findOwned(spaceId, userId);
        const images = await this.imageUploadService.findOwnedImages(spaceId, userId, dto.imageIds ?? []);
        const vision = await this.spaceVisionService.analyzeImages(images);
        const existingItems = await this.itemsService.findEntitiesBySpace(spaceId, userId);
        const theme = await this.themeEngineService.getThemeById(dto.themeId ?? space.themeId);
        const prompt = [dto.description ?? space.description ?? space.name, theme.name, theme.focus, ...(dto.items ?? []), vision.roomType, vision.theme]
            .filter(Boolean)
            .join(', ');
        const textDefinitions = await this.itemLLMService.generateItems({
            space,
            prompt,
            existingItems,
        });
        const definitions = this.mergeDefinitions([...vision.detectedItems, ...textDefinitions]);
        const canonicalItems = this.mergeSpaceItems([
            ...(space.items ?? []),
            ...(dto.items ?? []).map((name) => this.spaceItemFromName(name)),
            ...definitions.map((definition) => this.spaceItemFromName(definition.name ?? definition.type)),
        ]);
        const updatedSpace = await this.spacesService.updateItems(spaceId, userId, { items: canonicalItems });
        const sceneJson = this.themeEngineService.applyTheme(this.spaceCompositionService.composeSpaceItems(updatedSpace.items ?? [], theme.key), theme);
        const sceneVersion = await this.itemsService.createSceneVersionFromSceneJson(spaceId, userId, sceneJson);
        return { vision, sceneVersion };
    }
    mergeDefinitions(definitions) {
        const byType = new Map();
        definitions.forEach((definition) => byType.set(definition.type, definition));
        return [...byType.values()];
    }
    mergeSpaceItems(items) {
        const byName = new Map();
        items.forEach((item) => {
            if (item.name.trim())
                byName.set(item.name.trim().toLowerCase(), item);
        });
        return [...byName.values()];
    }
    spaceItemFromName(name) {
        return {
            name,
            position: [0, 0, 0],
            rotation: [0, 0, 0],
        };
    }
};
exports.SpaceGenerationService = SpaceGenerationService;
exports.SpaceGenerationService = SpaceGenerationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [spaces_service_1.SpacesService,
        image_upload_service_1.ImageUploadService,
        space_vision_service_1.SpaceVisionService,
        items_service_1.ItemsService,
        item_llm_service_1.ItemLLMService,
        space_composition_service_1.SpaceCompositionService,
        theme_engine_service_1.ThemeEngineService])
], SpaceGenerationService);
//# sourceMappingURL=space-generation.service.js.map