"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const item_entity_1 = require("../../database/entities/item.entity");
const scene_version_entity_1 = require("../../database/entities/scene-version.entity");
const auth_module_1 = require("../auth/auth.module");
const spaces_module_1 = require("../spaces/spaces.module");
const item_factory_service_1 = require("./item-factory.service");
const item_llm_service_1 = require("./item-llm.service");
const items_controller_1 = require("./items.controller");
const items_service_1 = require("./items.service");
const space_composition_service_1 = require("./space-composition.service");
let ItemsModule = class ItemsModule {
};
exports.ItemsModule = ItemsModule;
exports.ItemsModule = ItemsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([item_entity_1.ItemEntity, scene_version_entity_1.SceneVersionEntity]), auth_module_1.AuthModule, spaces_module_1.SpacesModule],
        controllers: [items_controller_1.ItemsController],
        providers: [items_service_1.ItemsService, item_factory_service_1.ItemFactoryService, item_llm_service_1.ItemLLMService, space_composition_service_1.SpaceCompositionService],
        exports: [items_service_1.ItemsService, item_llm_service_1.ItemLLMService, space_composition_service_1.SpaceCompositionService, typeorm_1.TypeOrmModule],
    })
], ItemsModule);
//# sourceMappingURL=items.module.js.map