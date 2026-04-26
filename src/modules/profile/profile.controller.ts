import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequestPasswordChangeDto } from './dto/request-password-change.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { VerifyPasswordOtpDto } from './dto/verify-password-otp.dto';
import { ProfileService } from './profile.service';

@ApiTags('Profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async getProfile(@CurrentUser() user: AuthUser) {
    return new ApiResponseDto('Profile fetched', await this.profileService.getProfile(user.id));
  }

  @Patch()
  async updateProfile(@CurrentUser() user: AuthUser, @Body() dto: UpdateProfileDto) {
    return new ApiResponseDto('Profile updated', await this.profileService.updateProfile(user.id, dto));
  }

  @Post('password/verify-request')
  async requestPasswordChange(@CurrentUser() user: AuthUser, @Body() dto: RequestPasswordChangeDto) {
    return new ApiResponseDto(
      'Password verification sent',
      await this.profileService.requestPasswordChange(user.id, dto),
    );
  }

  @Post('password/confirm-otp')
  async confirmPasswordChange(@CurrentUser() user: AuthUser, @Body() dto: VerifyPasswordOtpDto) {
    return new ApiResponseDto('Password updated', await this.profileService.verifyPasswordOtp(user.id, dto));
  }
}
