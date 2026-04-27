"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceGenerationModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../auth/auth.module");
const image_upload_module_1 = require("../image-upload/image-upload.module");
const items_module_1 = require("../items/items.module");
const spaces_module_1 = require("../spaces/spaces.module");
const space_vision_module_1 = require("../space-vision/space-vision.module");
const themes_module_1 = require("../themes/themes.module");
const space_generation_controller_1 = require("./space-generation.controller");
const space_generation_service_1 = require("./space-generation.service");
let SpaceGenerationModule = class SpaceGenerationModule {
};
exports.SpaceGenerationModule = SpaceGenerationModule;
exports.SpaceGenerationModule = SpaceGenerationModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, image_upload_module_1.ImageUploadModule, items_module_1.ItemsModule, spaces_module_1.SpacesModule, space_vision_module_1.SpaceVisionModule, themes_module_1.ThemesModule],
        controllers: [space_generation_controller_1.SpaceGenerationController],
        providers: [space_generation_service_1.SpaceGenerationService],
        exports: [space_generation_service_1.SpaceGenerationService],
    })
], SpaceGenerationModule);
//# sourceMappingURL=space-generation.module.js.map