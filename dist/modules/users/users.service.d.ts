import { Repository } from 'typeorm';
import { SubscriptionEntity } from '../../database/entities/subscription.entity';
import { UserEntity } from '../../database/entities/user.entity';
interface CreateUserInput {
    email: string;
    passwordHash: string;
    name: string;
}
export declare class UsersService {
    private readonly usersRepository;
    private readonly subscriptionsRepository;
    constructor(usersRepository: Repository<UserEntity>, subscriptionsRepository: Repository<SubscriptionEntity>);
    create(input: CreateUserInput): Promise<UserEntity>;
    findByEmail(email: string): Promise<UserEntity | null>;
    findById(id: string): Promise<UserEntity>;
    getActiveTier(userId: string): Promise<'free' | 'paid'>;
}
export {};
