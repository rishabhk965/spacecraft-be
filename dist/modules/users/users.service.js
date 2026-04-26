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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const subscription_entity_1 = require("../../database/entities/subscription.entity");
const user_entity_1 = require("../../database/entities/user.entity");
let UsersService = class UsersService {
    usersRepository;
    subscriptionsRepository;
    constructor(usersRepository, subscriptionsRepository) {
        this.usersRepository = usersRepository;
        this.subscriptionsRepository = subscriptionsRepository;
    }
    async create(input) {
        const existing = await this.usersRepository.findOne({ where: { email: input.email } });
        if (existing) {
            throw new common_1.ConflictException('Email is already registered');
        }
        const [firstName, ...lastNameParts] = input.name.trim().split(' ');
        const user = await this.usersRepository.save(this.usersRepository.create({
            ...input,
            firstName: firstName || null,
            lastName: lastNameParts.join(' ') || null,
        }));
        await this.subscriptionsRepository.save(this.subscriptionsRepository.create({
            userId: user.id,
            tier: 'free',
            status: 'active',
        }));
        return user;
    }
    async findByEmail(email) {
        return this.usersRepository.findOne({ where: { email } });
    }
    async findById(id) {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async getActiveTier(userId) {
        const subscription = await this.subscriptionsRepository.findOne({
            where: { userId, status: 'active' },
            order: { createdAt: 'DESC' },
        });
        return subscription?.tier ?? 'free';
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(subscription_entity_1.SubscriptionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map