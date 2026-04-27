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
exports.TrialGenerationService = void 0;
const common_1 = require("@nestjs/common");
const item_llm_service_1 = require("../items/item-llm.service");
const space_composition_service_1 = require("../items/space-composition.service");
const theme_engine_service_1 = require("../themes/theme-engine.service");
let TrialGenerationService = class TrialGenerationService {
    itemLLMService;
    spaceCompositionService;
    themeEngineService;
    constructor(itemLLMService, spaceCompositionService, themeEngineService) {
        this.itemLLMService = itemLLMService;
        this.spaceCompositionService = spaceCompositionService;
        this.themeEngineService = themeEngineService;
    }
    async generate(dto) {
        const description = dto.description?.trim() || 'An exploratory virtual space';
        const prompt = [description, ...(dto.items ?? []), ...(dto.imageNames ?? [])].filter(Boolean).join(', ');
        const definitions = await this.itemLLMService.generateItems({
            space: {
                id: 'trial-space',
                name: 'Explore Trial Space',
                description,
            },
            prompt,
            existingItems: [],
        });
        const theme = dto.themeId ? await this.themeEngineService.getThemeById(dto.themeId) : null;
        const baseSceneJson = this.spaceCompositionService.composeDefinitions(definitions, theme?.key ?? dto.theme ?? null);
        const sceneJson = theme ? this.themeEngineService.applyTheme(baseSceneJson, theme) : baseSceneJson;
        return {
            sceneJson,
            recommendations: this.buildRecommendations(sceneJson, description, theme?.name ?? dto.theme),
        };
    }
    buildRecommendations(sceneJson, description, theme) {
        const objectLabels = sceneJson.objects.map((object) => object.label.toLowerCase());
        const hasLighting = objectLabels.some((label) => /lamp|light/.test(label));
        return [
            {
                id: 'trial-main-cluster',
                instruction: 'Create one main activity cluster',
                reasoning: `Group the strongest objects around the core intent: "${description}". This makes the layout easier to understand and edit later.`,
                impact: 'high',
                status: 'pending',
            },
            {
                id: 'trial-lighting',
                instruction: hasLighting ? 'Move lighting closer to the focal zone' : 'Add layered lighting',
                reasoning: hasLighting
                    ? 'Lighting exists, but it should support the primary activity rather than float as a disconnected object.'
                    : 'Lighting gives the generated scene depth, mood, and visual hierarchy.',
                impact: 'medium',
                status: 'pending',
            },
            {
                id: 'trial-theme-hierarchy',
                instruction: 'Use theme as visual hierarchy',
                reasoning: `Use ${theme ?? 'the selected theme'} to separate focal items from supporting items instead of coloring everything equally.`,
                impact: 'medium',
                status: 'pending',
            },
        ];
    }
};
exports.TrialGenerationService = TrialGenerationService;
exports.TrialGenerationService = TrialGenerationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [item_llm_service_1.ItemLLMService,
        space_composition_service_1.SpaceCompositionService,
        theme_engine_service_1.ThemeEngineService])
], TrialGenerationService);
//# sourceMappingURL=trial-generation.service.js.map