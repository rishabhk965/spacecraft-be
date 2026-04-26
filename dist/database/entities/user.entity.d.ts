import { SpaceEntity } from './space.entity';
import { SubscriptionEntity } from './subscription.entity';
export declare class UserEntity {
    id: string;
    email: string;
    passwordHash: string;
    name: string;
    firstName: string | null;
    lastName: string | null;
    spaces: SpaceEntity[];
    subscriptions: SubscriptionEntity[];
    createdAt: Date;
    updatedAt: Date;
}
