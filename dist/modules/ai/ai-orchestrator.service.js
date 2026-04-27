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
exports.AiOrchestratorService = void 0;
const common_1 = require("@nestjs/common");
const spatial_engine_validator_1 = require("./spatial-engine-validator");
const llm_provider_service_1 = require("./llm-provider.service");
let AiOrchestratorService = class AiOrchestratorService {
    llmProviderService;
    constructor(llmProviderService) {
        this.llmProviderService = llmProviderService;
    }
    async getItemShape(itemName) {
        try {
            const response = await this.llmProviderService.generateJson(`Return JSON only for item geometry: {"shapeType":"box|cylinder|sphere","dimensions":{"width":number,"height":number,"depth":number,"unit":"m"},"confidence":number}. Item: ${itemName}`);
            return (0, spatial_engine_validator_1.normalizeItemShape)(itemName, response, 'gemini');
        }
        catch {
            return {
                ...(0, spatial_engine_validator_1.fallbackShapeForItem)(itemName),
                confidence: 0.45,
                provider: 'fallback',
            };
        }
    }
    async beautifySpace(input) {
        const fallbackItems = (0, spatial_engine_validator_1.fallbackBeautifiedItems)(input.items);
        try {
            const response = await this.llmProviderService.generateJson([
                'Return JSON only in this shape:',
                '{"items":[{"name":"string","shapeType":"box|cylinder|sphere","dimensions":{"width":number,"height":number,"depth":number,"unit":"m"},"position":[x,y,z],"rotation":[x,y,z],"material":{"color":"#RRGGBB","finish":"matte|gloss|fabric|wood|metal"},"mass":number,"isDraggable":boolean,"collision":{"buffer":0.5,"adjusted":boolean,"overlapsResolved":number},"confidence":number,"reasoning":"string"}],"verdict":{"score":number,"verdict":"string","strengths":["string"],"issues":["string"],"improvements":["string"]}}',
                'Room bounds are x:-5..5 and z:-5..5. Do not output coordinates outside the room. Furniture should sit on the floor.',
                'Act as a collision-avoidance engine. Use item dimensions to calculate bounding boxes. Ensure bounding boxes do not overlap and keep at least 0.5 units of walking-path buffer between major furniture pieces.',
                `Theme: ${JSON.stringify(input.theme)}.`,
                `Items: ${JSON.stringify(input.items)}.`,
            ].join('\n'));
            const normalizedItems = (0, spatial_engine_validator_1.normalizeEnrichedItems)(response.items ?? [], fallbackItems);
            const items = normalizedItems.length ? normalizedItems : fallbackItems;
            const verdict = (0, spatial_engine_validator_1.normalizeDesignVerdict)(response.verdict);
            if (items.some((item) => item.collision?.adjusted)) {
                verdict.improvements = [
                    ...verdict.improvements,
                    'A deterministic collision pass adjusted near-overlapping items to preserve the 0.5m walking-path buffer.',
                ];
            }
            return {
                items,
                verdict,
            };
        }
        catch {
            return {
                items: fallbackItems,
                verdict: fallbackDesignVerdict(fallbackItems),
            };
        }
    }
    async generateRecommendations(input) {
        const existingNames = new Set(input.items.map((item) => normalizeName(item.name)));
        const fallbackNames = themeSpecificSuggestionNames(input.theme)
            .filter((element) => !existingNames.has(normalizeName(element)))
            .slice(0, 3);
        try {
            const response = await this.llmProviderService.generateJson([
                'Return JSON only: {"recommendations":[{"name":"string","reason":"string"}]}.',
                'Suggest missing theme-specific items only. Do not suggest duplicates.',
                `Theme: ${JSON.stringify(input.theme)}.`,
                `Current items: ${JSON.stringify(input.items.map((item) => item.name))}.`,
            ].join('\n'));
            return (0, spatial_engine_validator_1.normalizeRecommendations)(response, fallbackNames, input.theme.name);
        }
        catch {
            return (0, spatial_engine_validator_1.normalizeRecommendations)([], fallbackNames, input.theme.name);
        }
    }
    async getDesignVerdict(input) {
        try {
            const response = await this.llmProviderService.generateJson([
                'Return JSON only: {"score":number,"verdict":"string","strengths":["string"],"issues":["string"],"improvements":["string"]}.',
                'Judge the 3D layout quality, theme fit, circulation, overlaps, and missing anchors.',
                `Theme: ${JSON.stringify(input.theme)}.`,
                `Items: ${JSON.stringify(input.items)}.`,
            ].join('\n'));
            return (0, spatial_engine_validator_1.normalizeDesignVerdict)(response);
        }
        catch {
            return fallbackDesignVerdict(input.items);
        }
    }
};
exports.AiOrchestratorService = AiOrchestratorService;
exports.AiOrchestratorService = AiOrchestratorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [llm_provider_service_1.LlmProviderService])
], AiOrchestratorService);
function fallbackDesignVerdict(items) {
    return {
        score: items.length ? 68 : 35,
        verdict: items.length
            ? 'The layout is usable, with deterministic spacing applied while Gemini is unavailable.'
            : 'Add a few core items before requesting a full spatial analysis.',
        strengths: items.length ? ['Objects are kept inside the 10x10 meter room bounds.'] : [],
        issues: items.length ? ['AI qualitative analysis is unavailable, so this verdict uses local heuristics.'] : ['No items are available to analyze.'],
        improvements: ['Add theme-specific anchor objects, lighting, and a floor accent to improve the composition.'],
    };
}
function themeSpecificSuggestionNames(theme) {
    const themeName = normalizeName(`${theme.key ?? ''} ${theme.name}`);
    if (themeName.includes('cozy')) {
        return ['Warm Stand Lamp', 'Fleece Blanket'];
    }
    if (themeName.includes('cyberpunk')) {
        return ['Neon Sign', 'Metal Desk'];
    }
    return theme.keyElements;
}
function normalizeName(value) {
    return value.trim().toLowerCase();
}
//# sourceMappingURL=ai-orchestrator.service.js.map