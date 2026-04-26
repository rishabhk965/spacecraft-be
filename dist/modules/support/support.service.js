"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportService = void 0;
const common_1 = require("@nestjs/common");
const SUPPORT_FAQS = [
    {
        id: 'generate-3d-view',
        question: 'How do I generate a 3D view?',
        answer: 'Create a space, add room context and furniture inputs, then open the space studio and run Generate AI scene.',
    },
    {
        id: 'trial-auth',
        question: 'Can I try SpaceCraft without signing in?',
        answer: 'Yes. The Explore Trial page lets you define a virtual space and preview the 3D experience without an account.',
    },
    {
        id: 'themes',
        question: 'Can I change the design theme?',
        answer: 'Yes. Themes are backend-defined and can be applied from the Space Studio for each saved space.',
    },
    {
        id: 'subscription',
        question: 'What does the free plan include?',
        answer: 'The free plan is designed for exploration. The profile subscription section is ready for future plan expansion.',
    },
];
let SupportService = class SupportService {
    listFaqs() {
        return SUPPORT_FAQS;
    }
    respondToMessage(dto) {
        const text = dto.message.toLowerCase();
        const message = this.resolveResponse(text);
        return {
            id: `support-${Date.now()}`,
            author: 'SpaceCraft Support Bot',
            message,
            createdAt: new Date().toISOString(),
            suggestedActions: ['Open My Spaces', 'Try Explore Trial', 'Review profile settings'],
        };
    }
    resolveResponse(message) {
        if (message.includes('password') || message.includes('otp')) {
            return 'Password changes start from Profile. Verify your current password, then confirm the OTP sent to your linked email.';
        }
        if (message.includes('space') || message.includes('3d')) {
            return 'Your saved spaces live in My Spaces. Open any tile to continue editing the 3D scene, theme, and recommendations.';
        }
        if (message.includes('theme') || message.includes('design')) {
            return 'Themes are selected per space and guide colors, materials, and visual tone. Start with the theme closest to your design goal, then refine the layout.';
        }
        return 'I can help with profile settings, saved spaces, 3D generation, themes, and account access. Tell me what you are trying to do next.';
    }
};
exports.SupportService = SupportService;
exports.SupportService = SupportService = __decorate([
    (0, common_1.Injectable)()
], SupportService);
//# sourceMappingURL=support.service.js.map