import { Repository } from 'typeorm';
import { PasswordVerificationEntity } from '../../database/entities/password-verification.entity';
import { UserEntity } from '../../database/entities/user.entity';
import { UsersService } from '../users/users.service';
import { RequestPasswordChangeDto } from './dto/request-password-change.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { VerifyPasswordOtpDto } from './dto/verify-password-otp.dto';
import { ProfileMailerService } from './profile-mailer.service';
export interface ProfileResponse {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    subscription: {
        tier: 'free' | 'paid';
        label: string;
        status: 'active';
    };
}
export declare class ProfileService {
    private readonly usersRepository;
    private readonly passwordVerificationsRepository;
    private readonly usersService;
    private readonly profileMailerService;
    constructor(usersRepository: Repository<UserEntity>, passwordVerificationsRepository: Repository<PasswordVerificationEntity>, usersService: UsersService, profileMailerService: ProfileMailerService);
    getProfile(userId: string): Promise<ProfileResponse>;
    updateProfile(userId: string, dto: UpdateProfileDto): Promise<ProfileResponse>;
    requestPasswordChange(userId: string, dto: RequestPasswordChangeDto): Promise<{
        verificationId: string;
        maskedEmail: string;
    }>;
    verifyPasswordOtp(userId: string, dto: VerifyPasswordOtpDto): Promise<{
        updated: true;
    }>;
    private toProfileResponse;
    private generateOtp;
    private maskEmail;
}
