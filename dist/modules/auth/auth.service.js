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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const users_service_1 = require("../users/users.service");
const jwt_secret_util_1 = require("./jwt-secret.util");
let AuthService = class AuthService {
    usersService;
    jwtService;
    configService;
    constructor(usersService, jwtService, configService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async register(dto) {
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = await this.usersService.create({
            email: dto.email.toLowerCase(),
            name: dto.name,
            passwordHash,
        });
        return { user: this.toAuthProfile(user), tokens: await this.issueTokens(user) };
    }
    async login(dto) {
        const user = await this.usersService.findByEmail(dto.email.toLowerCase());
        const validPassword = user ? await bcrypt.compare(dto.password, user.passwordHash) : false;
        if (!user || !validPassword) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        return { user: this.toAuthProfile(user), tokens: await this.issueTokens(user) };
    }
    async refresh(userId, email) {
        return this.issueTokens({ id: userId, email });
    }
    async issueTokens(user) {
        const basePayload = { id: user.id, email: user.email };
        const accessToken = await this.jwtService.signAsync({ ...basePayload, tokenType: 'access' }, {
            secret: (0, jwt_secret_util_1.getJwtSecret)(this.configService, 'JWT_ACCESS_SECRET'),
            expiresIn: '15m',
        });
        const refreshToken = await this.jwtService.signAsync({ ...basePayload, tokenType: 'refresh' }, {
            secret: (0, jwt_secret_util_1.getJwtSecret)(this.configService, 'JWT_REFRESH_SECRET'),
            expiresIn: '30d',
        });
        return { accessToken, refreshToken };
    }
    toAuthProfile(user) {
        return {
            id: user.id,
            email: user.email,
            name: user.name,
            firstName: user.firstName,
            lastName: user.lastName,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map