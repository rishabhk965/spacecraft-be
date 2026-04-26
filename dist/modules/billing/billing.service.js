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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingService = exports.FREE_TIER_SPACE_LIMIT = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
exports.FREE_TIER_SPACE_LIMIT = 3;
let BillingService = class BillingService {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    async assertCanCreateSpace(userId, currentSpaceCount) {
        const tier = await this.usersService.getActiveTier(userId);
        if (tier === 'paid') {
            return;
        }
        if (currentSpaceCount >= exports.FREE_TIER_SPACE_LIMIT) {
            throw new common_1.ForbiddenException('Free tier supports a maximum of 3 space designs');
        }
    }
};
exports.BillingService = BillingService;
exports.BillingService = BillingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], BillingService);
//# sourceMappingURL=billing.service.js.map