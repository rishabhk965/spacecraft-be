import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { RequestPasswordChangeDto } from './dto/request-password-change.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { VerifyPasswordOtpDto } from './dto/verify-password-otp.dto';
import { ProfileService } from './profile.service';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    getProfile(user: AuthUser): Promise<ApiResponseDto<import("./profile.service").ProfileResponse>>;
    updateProfile(user: AuthUser, dto: UpdateProfileDto): Promise<ApiResponseDto<import("./profile.service").ProfileResponse>>;
    requestPasswordChange(user: AuthUser, dto: RequestPasswordChangeDto): Promise<ApiResponseDto<{
        verificationId: string;
        maskedEmail: string;
    }>>;
    confirmPasswordChange(user: AuthUser, dto: VerifyPasswordOtpDto): Promise<ApiResponseDto<{
        updated: true;
    }>>;
}
