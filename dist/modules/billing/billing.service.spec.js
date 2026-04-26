"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const billing_service_1 = require("./billing.service");
describe('BillingService', () => {
    it('allows paid users to create spaces beyond the free limit', async () => {
        const service = new billing_service_1.BillingService({ getActiveTier: jest.fn().mockResolvedValue('paid') });
        await expect(service.assertCanCreateSpace('user-1', 20)).resolves.toBeUndefined();
    });
    it('blocks free users after three spaces', async () => {
        const service = new billing_service_1.BillingService({ getActiveTier: jest.fn().mockResolvedValue('free') });
        await expect(service.assertCanCreateSpace('user-1', billing_service_1.FREE_TIER_SPACE_LIMIT)).rejects.toThrow(common_1.ForbiddenException);
    });
});
//# sourceMappingURL=billing.service.spec.js.map