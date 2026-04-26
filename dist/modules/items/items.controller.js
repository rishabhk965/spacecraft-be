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
exports.ItemsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_response_dto_1 = require("../../common/dto/api-response.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const create_default_items_dto_1 = require("./dto/create-default-items.dto");
const create_item_dto_1 = require("./dto/create-item.dto");
const generate_layout_dto_1 = require("./dto/generate-layout.dto");
const items_service_1 = require("./items.service");
let ItemsController = class ItemsController {
    itemsService;
    constructor(itemsService) {
        this.itemsService = itemsService;
    }
    async create(user, dto) {
        return new api_response_dto_1.ApiResponseDto('Item created', await this.itemsService.create(user.id, dto));
    }
    async listBySpace(user, id) {
        return new api_response_dto_1.ApiResponseDto('Items fetched', await this.itemsService.listBySpace(id, user.id));
    }
    async createDefaults(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Default items created', await this.itemsService.createDefaultItems(id, user.id, dto.spaceType));
    }
    async generateLayout(user, id, dto) {
        return new api_response_dto_1.ApiResponseDto('Layout items generated', await this.itemsService.generateLayout(id, user.id, dto));
    }
    async composeScene(user, id) {
        return new api_response_dto_1.ApiResponseDto('Scene composed from items', await this.itemsService.composeScene(id, user.id));
    }
};
exports.ItemsController = ItemsController;
__decorate([
    (0, common_1.Post)('items'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_item_dto_1.CreateItemDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('spaces/:id/items'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "listBySpace", null);
__decorate([
    (0, common_1.Post)('spaces/:id/items/defaults'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, create_default_items_dto_1.CreateDefaultItemsDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "createDefaults", null);
__decorate([
    (0, common_1.Post)('spaces/:id/generate-layout'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, generate_layout_dto_1.GenerateLayoutDto]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "generateLayout", null);
__decorate([
    (0, common_1.Post)('spaces/:id/compose-scene'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "composeScene", null);
exports.ItemsController = ItemsController = __decorate([
    (0, swagger_1.ApiTags)('Items'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [items_service_1.ItemsService])
], ItemsController);
//# sourceMappingURL=items.controller.js.map