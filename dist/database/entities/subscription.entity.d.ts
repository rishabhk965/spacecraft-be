import { UserEntity } from './user.entity';
export type SubscriptionTier = 'free' | 'paid';
export type SubscriptionStatus = 'active' | 'inactive' | 'trialing' | 'past_due';
export declare class SubscriptionEntity {
    id: string;
    user: UserEntity;
    userId: string;
    tier: SubscriptionTier;
    status: SubscriptionStatus;
    providerCustomerId: string | null;
    currentPeriodEnd: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
