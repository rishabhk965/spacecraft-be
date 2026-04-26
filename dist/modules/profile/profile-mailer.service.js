"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ProfileMailerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileMailerService = void 0;
const common_1 = require("@nestjs/common");
let ProfileMailerService = ProfileMailerService_1 = class ProfileMailerService {
    logger = new common_1.Logger(ProfileMailerService_1.name);
    async sendPasswordVerification(email, otp, verificationId) {
        const verificationLink = `/profile?verificationId=${verificationId}`;
        this.logger.log({ email, verificationLink, otp }, 'Password verification email queued. Replace ProfileMailerService with a production email adapter.');
    }
};
exports.ProfileMailerService = ProfileMailerService;
exports.ProfileMailerService = ProfileMailerService = ProfileMailerService_1 = __decorate([
    (0, common_1.Injectable)()
], ProfileMailerService);
//# sourceMappingURL=profile-mailer.service.js.map