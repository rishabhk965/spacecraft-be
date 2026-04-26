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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_response_dto_1 = require("../../common/dto/api-response.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const apply_theme_dto_1 = require("./dto/apply-theme.dto");
const create_scene_version_dto_1 = require("./dto/create-scene-version.dto");
const update_scene_object_dto_1 = require("./dto/update-scene-object.dto");
const scene_service_1 = require("./scene.service");
let SceneController = class SceneController {
    sceneService;
    constructor(sceneService) {
        this.sceneService = sceneService;
    }
    async latest(user, id) {
        return new api_response_dto_1.ApiResponseDto('Scene fetched', await this.sceneService.latest(id, user.id));
    }
    async createVersion(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Scene version created', await this.sceneService.createVersion(id, user.id, dto));
    }
    async updateObject(user, id, objectId, dto) {
        return new api_response_dto_1.ApiResponseDto('Scene object updated', await this.sceneService.updateObject(id, user.id, objectId, dto));
    }
    async applyTheme(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Theme applied', await this.sceneService.applyTheme(id, user.id, dto));
    }
};
exports.SceneController = SceneController;
__decorate([
    (0, common_1.Get)('scene'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], SceneController.prototype, "latest", null);
__decorate([
    (0, common_1.Post)('scene/versions'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, create_scene_version_dto_1.CreateSceneVersionDto]),
    __metadata("design:returntype", Promise)
], SceneController.prototype, "createVersion", null);
__decorate([
    (0, common_1.Patch)('scene/objects/:objectId'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Param)('objectId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, update_scene_object_dto_1.UpdateSceneObjectDto]),
    __metadata("design:returntype", Promise)
], SceneController.prototype, "updateObject", null);
__decorate([
    (0, common_1.Post)('apply-theme'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, apply_theme_dto_1.ApplyThemeDto]),
    __metadata("design:returntype", Promise)
], SceneController.prototype, "applyTheme", null);
exports.SceneController = SceneController = __decorate([
    (0, swagger_1.ApiTags)('Scene'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('spaces/:id'),
    __metadata("design:paramtypes", [scene_service_1.SceneService])
], SceneController);
//# sourceMappingURL=scene.controller.js.map