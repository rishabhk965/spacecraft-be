import { ForbiddenException } from '@nestjs/common';
import { BillingService, FREE_TIER_SPACE_LIMIT } from './billing.service';

describe('BillingService', () => {
  it('allows paid users to create spaces beyond the free limit', async () => {
    const service = new BillingService({ getActiveTier: jest.fn().mockResolvedValue('paid') } as never);

    await expect(service.assertCanCreateSpace('user-1', 20)).resolves.toBeUndefined();
  });

  it('blocks free users after three spaces', async () => {
    const service = new BillingService({ getActiveTier: jest.fn().mockResolvedValue('free') } as never);

    await expect(service.assertCanCreateSpace('user-1', FREE_TIER_SPACE_LIMIT)).rejects.toThrow(
      ForbiddenException,
    );
  });
});
