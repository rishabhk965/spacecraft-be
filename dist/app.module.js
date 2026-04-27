"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const ai_module_1 = require("./modules/ai/ai.module");
const ai_pipeline_module_1 = require("./modules/ai-pipeline/ai-pipeline.module");
const assets_module_1 = require("./modules/assets/assets.module");
const auth_module_1 = require("./modules/auth/auth.module");
const billing_module_1 = require("./modules/billing/billing.module");
const image_upload_module_1 = require("./modules/image-upload/image-upload.module");
const items_module_1 = require("./modules/items/items.module");
const navigation_module_1 = require("./modules/navigation/navigation.module");
const profile_module_1 = require("./modules/profile/profile.module");
const recommendations_module_1 = require("./modules/recommendations/recommendations.module");
const scene_module_1 = require("./modules/scene/scene.module");
const spaces_module_1 = require("./modules/spaces/spaces.module");
const space_generation_module_1 = require("./modules/space-generation/space-generation.module");
const space_vision_module_1 = require("./modules/space-vision/space-vision.module");
const support_module_1 = require("./modules/support/support.module");
const themes_module_1 = require("./modules/themes/themes.module");
const trial_module_1 = require("./modules/trial/trial.module");
const users_module_1 = require("./modules/users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    url: config.get('DATABASE_URL') ??
                        'postgres://spacecraft:spacecraft@localhost:5432/spacecraft_ai',
                    autoLoadEntities: true,
                    synchronize: config.get('NODE_ENV') !== 'production',
                }),
            }),
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            profile_module_1.ProfileModule,
            navigation_module_1.NavigationModule,
            support_module_1.SupportModule,
            trial_module_1.TrialModule,
            billing_module_1.BillingModule,
            spaces_module_1.SpacesModule,
            items_module_1.ItemsModule,
            image_upload_module_1.ImageUploadModule,
            space_vision_module_1.SpaceVisionModule,
            space_generation_module_1.SpaceGenerationModule,
            assets_module_1.AssetsModule,
            themes_module_1.ThemesModule,
            scene_module_1.SceneModule,
            ai_module_1.AiModule,
            ai_pipeline_module_1.AiPipelineModule,
            recommendations_module_1.RecommendationsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map