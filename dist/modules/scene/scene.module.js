"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const auth_module_1 = require("../auth/auth.module");
const items_module_1 = require("../items/items.module");
const spaces_module_1 = require("../spaces/spaces.module");
const themes_module_1 = require("../themes/themes.module");
const scene_controller_1 = require("./scene.controller");
const scene_service_1 = require("./scene.service");
let SceneModule = class SceneModule {
};
exports.SceneModule = SceneModule;
exports.SceneModule = SceneModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([scene_version_entity_1.SceneVersionEntity]), auth_module_1.AuthModule, items_module_1.ItemsModule, spaces_module_1.SpacesModule, themes_module_1.ThemesModule],
        controllers: [scene_controller_1.SceneController],
        providers: [scene_service_1.SceneService],
        exports: [scene_service_1.SceneService, typeorm_1.TypeOrmModule],
    })
], SceneModule);
//# sourceMappingURL=scene.module.js.map