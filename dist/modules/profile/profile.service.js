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
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = require("bcryptjs");
const typeorm_2 = require("typeorm");
const password_verification_entity_1 = require("../../database/entities/password-verification.entity");
const user_entity_1 = require("../../database/entities/user.entity");
const users_service_1 = require("../users/users.service");
const profile_mailer_service_1 = require("./profile-mailer.service");
let ProfileService = class ProfileService {
    usersRepository;
    passwordVerificationsRepository;
    usersService;
    profileMailerService;
    constructor(usersRepository, passwordVerificationsRepository, usersService, profileMailerService) {
        this.usersRepository = usersRepository;
        this.passwordVerificationsRepository = passwordVerificationsRepository;
        this.usersService = usersService;
        this.profileMailerService = profileMailerService;
    }
    async getProfile(userId) {
        const user = await this.usersService.findById(userId);
        return this.toProfileResponse(user);
    }
    async updateProfile(userId, dto) {
        const normalizedEmail = dto.email.toLowerCase();
        const existing = await this.usersRepository.findOne({ where: { email: normalizedEmail } });
        if (existing && existing.id !== userId) {
            throw new common_1.ConflictException('Email is already registered');
        }
        const user = await this.usersService.findById(userId);
        user.firstName = dto.firstName.trim();
        user.lastName = dto.lastName.trim();
        user.name = `${user.firstName} ${user.lastName}`.trim();
        user.email = normalizedEmail;
        return this.toProfileResponse(await this.usersRepository.save(user));
    }
    async requestPasswordChange(userId, dto) {
        if (dto.newPassword !== dto.confirmNewPassword) {
            throw new common_1.BadRequestException('New password and confirmation do not match');
        }
        const user = await this.usersService.findById(userId);
        const validPassword = await bcrypt.compare(dto.currentPassword, user.passwordHash);
        if (!validPassword) {
            throw new common_1.UnauthorizedException('Failed to authenticate. Please try again.');
        }
        await this.passwordVerificationsRepository.update({ userId, consumedAt: (0, typeorm_2.IsNull)() }, { consumedAt: new Date() });
        const otp = this.generateOtp();
        const verification = await this.passwordVerificationsRepository.save(this.passwordVerificationsRepository.create({
            userId,
            otpHash: await bcrypt.hash(otp, 12),
            newPasswordHash: await bcrypt.hash(dto.newPassword, 12),
            expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            consumedAt: null,
        }));
        await this.profileMailerService.sendPasswordVerification(user.email, otp, verification.id);
        return {
            verificationId: verification.id,
            maskedEmail: this.maskEmail(user.email),
        };
    }
    async verifyPasswordOtp(userId, dto) {
        const verification = await this.passwordVerificationsRepository.findOne({
            where: { id: dto.verificationId, userId, consumedAt: (0, typeorm_2.IsNull)() },
        });
        if (!verification || verification.expiresAt.getTime() < Date.now()) {
            throw new common_1.UnauthorizedException('Failed to authenticate. Please try again.');
        }
        const validOtp = await bcrypt.compare(dto.otp, verification.otpHash);
        if (!validOtp) {
            throw new common_1.UnauthorizedException('Failed to authenticate. Please try again.');
        }
        const user = await this.usersService.findById(userId);
        user.passwordHash = verification.newPasswordHash;
        verification.consumedAt = new Date();
        await this.usersRepository.save(user);
        await this.passwordVerificationsRepository.save(verification);
        return { updated: true };
    }
    async toProfileResponse(user) {
        const [fallbackFirstName, ...fallbackLastNameParts] = user.name.split(' ');
        const tier = await this.usersService.getActiveTier(user.id);
        return {
            id: user.id,
            firstName: user.firstName ?? fallbackFirstName ?? '',
            lastName: user.lastName ?? fallbackLastNameParts.join(' '),
            email: user.email,
            subscription: {
                tier,
                label: tier === 'paid' ? 'SpaceCraft Pro' : 'Free Explorer Plan',
                status: 'active',
            },
        };
    }
    generateOtp() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    maskEmail(email) {
        const [name, domain] = email.split('@');
        if (!domain)
            return email;
        return `${name.slice(0, 2)}***@${domain}`;
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(password_verification_entity_1.PasswordVerificationEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        users_service_1.UsersService,
        profile_mailer_service_1.ProfileMailerService])
], ProfileService);
//# sourceMappingURL=profile.service.js.map