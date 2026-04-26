"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiPipelineModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const furniture_input_entity_1 = require("../../database/entities/furniture-input.entity");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const space_asset_entity_1 = require("../../database/entities/space-asset.entity");
const auth_module_1 = require("../auth/auth.module");
const items_module_1 = require("../items/items.module");
const spaces_module_1 = require("../spaces/spaces.module");
const ai_pipeline_controller_1 = require("./ai-pipeline.controller");
const ai_pipeline_service_1 = require("./ai-pipeline.service");
const mock_vision_model_service_1 = require("./mock-vision-model.service");
let AiPipelineModule = class AiPipelineModule {
};
exports.AiPipelineModule = AiPipelineModule;
exports.AiPipelineModule = AiPipelineModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([space_asset_entity_1.SpaceAssetEntity, furniture_input_entity_1.FurnitureInputEntity, scene_version_entity_1.SceneVersionEntity]),
            auth_module_1.AuthModule,
            spaces_module_1.SpacesModule,
            items_module_1.ItemsModule,
        ],
        controllers: [ai_pipeline_controller_1.AiPipelineController],
        providers: [
            ai_pipeline_service_1.AiPipelineService,
            mock_vision_model_service_1.MockVisionModelService,
            { provide: ai_pipeline_service_1.VISION_MODEL_PORT, useExisting: mock_vision_model_service_1.MockVisionModelService },
        ],
        exports: [ai_pipeline_service_1.AiPipelineService],
    })
], AiPipelineModule);
//# sourceMappingURL=ai-pipeline.module.js.map