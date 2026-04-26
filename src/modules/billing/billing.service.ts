import { ForbiddenException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

export const FREE_TIER_SPACE_LIMIT = 3;

@Injectable()
export class BillingService {
  constructor(private readonly usersService: UsersService) {}

  async assertCanCreateSpace(userId: string, currentSpaceCount: number): Promise<void> {
    const tier = await this.usersService.getActiveTier(userId);
    if (tier === 'paid') {
      return;
    }
    if (currentSpaceCount >= FREE_TIER_SPACE_LIMIT) {
      throw new ForbiddenException('Free tier supports a maximum of 3 space designs');
    }
  }
}
