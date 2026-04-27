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
exports.SpacesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_response_dto_1 = require("../../common/dto/api-response.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const create_furniture_input_dto_1 = require("./dto/create-furniture-input.dto");
const create_space_dto_1 = require("./dto/create-space.dto");
const generate_ai_design_dto_1 = require("./dto/generate-ai-design.dto");
const update_space_items_dto_1 = require("./dto/update-space-items.dto");
const spaces_service_1 = require("./spaces.service");
let SpacesController = class SpacesController {
    spacesService;
    constructor(spacesService) {
        this.spacesService = spacesService;
    }
    async create(user, dto) {
        return new api_response_dto_1.ApiResponseDto('Space created', await this.spacesService.create(user.id, dto));
    }
    async list(user) {
        return new api_response_dto_1.ApiResponseDto('Spaces fetched', await this.spacesService.list(user.id));
    }
    async get(user, id) {
        return new api_response_dto_1.ApiResponseDto('Space fetched', await this.spacesService.findOwned(id, user.id));
    }
    async updateItems(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Space items updated', await this.spacesService.updateItems(id, user.id, dto));
    }
    async generateAiDesign(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('AI design insight generated', await this.spacesService.generateAiDesign(id, user.id, dto));
    }
    async addFurniture(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Furniture input saved', await this.spacesService.addFurnitureInput(id, user.id, dto));
    }
    async listFurniture(user, id) {
        return new api_response_dto_1.ApiResponseDto('Furniture inputs fetched', await this.spacesService.listFurnitureInputs(id, user.id));
    }
};
exports.SpacesController = SpacesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_space_dto_1.CreateSpaceDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id/items'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_space_items_dto_1.UpdateSpaceItemsDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "updateItems", null);
__decorate([
    (0, common_1.Post)(':id/ai-design'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, generate_ai_design_dto_1.GenerateAiDesignDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "generateAiDesign", null);
__decorate([
    (0, common_1.Post)(':id/furniture-inputs'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, create_furniture_input_dto_1.CreateFurnitureInputDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "addFurniture", null);
__decorate([
    (0, common_1.Get)(':id/furniture-inputs'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "listFurniture", null);
exports.SpacesController = SpacesController = __decorate([
    (0, swagger_1.ApiTags)('Spaces'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('spaces'),
    __metadata("design:paramtypes", [spaces_service_1.SpacesService])
], SpacesController);
//# sourceMappingURL=spaces.controller.js.map