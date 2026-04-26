"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const furniture_input_entity_1 = require("../../database/entities/furniture-input.entity");
const space_entity_1 = require("../../database/entities/space.entity");
const auth_module_1 = require("../auth/auth.module");
const billing_module_1 = require("../billing/billing.module");
const spaces_controller_1 = require("./spaces.controller");
const spaces_service_1 = require("./spaces.service");
let SpacesModule = class SpacesModule {
};
exports.SpacesModule = SpacesModule;
exports.SpacesModule = SpacesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([space_entity_1.SpaceEntity, furniture_input_entity_1.FurnitureInputEntity]), auth_module_1.AuthModule, billing_module_1.BillingModule],
        controllers: [spaces_controller_1.SpacesController],
        providers: [spaces_service_1.SpacesService],
        exports: [spaces_service_1.SpacesService, typeorm_1.TypeOrmModule],
    })
], SpacesModule);
//# sourceMappingURL=spaces.module.js.map