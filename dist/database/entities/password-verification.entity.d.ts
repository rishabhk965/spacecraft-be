import { UserEntity } from './user.entity';
export declare class PasswordVerificationEntity {
    id: string;
    user: UserEntity;
    userId: string;
    otpHash: string;
    newPasswordHash: string;
    expiresAt: Date;
    consumedAt: Date | null;
    createdAt: Date;
}
