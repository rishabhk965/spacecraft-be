import { UsersService } from '../users/users.service';
export declare const FREE_TIER_SPACE_LIMIT = 3;
export declare class BillingService {
    private readonly usersService;
    constructor(usersService: UsersService);
    assertCanCreateSpace(userId: string, currentSpaceCount: number): Promise<void>;
}
