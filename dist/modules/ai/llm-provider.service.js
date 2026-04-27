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
exports.LlmProviderService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const generative_ai_1 = require("@google/generative-ai");
const spatial_engine_validator_1 = require("./spatial-engine-validator");
const spatial_engine_types_1 = require("./spatial-engine.types");
let LlmProviderService = class LlmProviderService {
    configService;
    model;
    constructor(configService) {
        this.configService = configService;
        const apiKey = this.configService.get('GOOGLE_GEMINI_API_KEY');
        this.model = apiKey
            ? new generative_ai_1.GoogleGenerativeAI(apiKey).getGenerativeModel({
                model: this.configService.get('GOOGLE_GEMINI_MODEL') ?? 'gemini-1.5-flash',
                systemInstruction: spatial_engine_types_1.SPATIAL_ENGINE_SYSTEM_INSTRUCTION,
            })
            : null;
    }
    async generateJson(prompt) {
        if (!this.model) {
            throw new common_1.ServiceUnavailableException('GOOGLE_GEMINI_API_KEY is not configured');
        }
        const result = await this.model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
        });
        return (0, spatial_engine_validator_1.parseStrictJson)(result.response.text());
    }
};
exports.LlmProviderService = LlmProviderService;
exports.LlmProviderService = LlmProviderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], LlmProviderService);
//# sourceMappingURL=llm-provider.service.js.map