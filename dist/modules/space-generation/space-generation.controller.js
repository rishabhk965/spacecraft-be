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
exports.SpaceGenerationController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_response_dto_1 = require("../../common/dto/api-response.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const generate_space_dto_1 = require("./dto/generate-space.dto");
const space_generation_service_1 = require("./space-generation.service");
let SpaceGenerationController = class SpaceGenerationController {
    spaceGenerationService;
    constructor(spaceGenerationService) {
        this.spaceGenerationService = spaceGenerationService;
    }
    async generate(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Space generated', await this.spaceGenerationService.generate(id, user.id, dto));
    }
};
exports.SpaceGenerationController = SpaceGenerationController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, generate_space_dto_1.GenerateSpaceDto]),
    __metadata("design:returntype", Promise)
], SpaceGenerationController.prototype, "generate", null);
exports.SpaceGenerationController = SpaceGenerationController = __decorate([
    (0, swagger_1.ApiTags)('Space Generation'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('spaces/:id/generate'),
    __metadata("design:paramtypes", [space_generation_service_1.SpaceGenerationService])
], SpaceGenerationController);
//# sourceMappingURL=space-generation.controller.js.map