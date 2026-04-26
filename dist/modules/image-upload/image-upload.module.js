"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageUploadModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const space_asset_entity_1 = require("../../database/entities/space-asset.entity");
const auth_module_1 = require("../auth/auth.module");
const spaces_module_1 = require("../spaces/spaces.module");
const image_upload_controller_1 = require("./image-upload.controller");
const image_upload_service_1 = require("./image-upload.service");
let ImageUploadModule = class ImageUploadModule {
};
exports.ImageUploadModule = ImageUploadModule;
exports.ImageUploadModule = ImageUploadModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([space_asset_entity_1.SpaceAssetEntity]), auth_module_1.AuthModule, config_1.ConfigModule, spaces_module_1.SpacesModule],
        controllers: [image_upload_controller_1.ImageUploadController],
        providers: [image_upload_service_1.ImageUploadService],
        exports: [image_upload_service_1.ImageUploadService],
    })
], ImageUploadModule);
//# sourceMappingURL=image-upload.module.js.map