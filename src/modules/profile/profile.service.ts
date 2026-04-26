import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { IsNull, Repository } from 'typeorm';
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

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(PasswordVerificationEntity)
    private readonly passwordVerificationsRepository: Repository<PasswordVerificationEntity>,
    private readonly usersService: UsersService,
    private readonly profileMailerService: ProfileMailerService,
  ) {}

  async getProfile(userId: string): Promise<ProfileResponse> {
    const user = await this.usersService.findById(userId);
    return this.toProfileResponse(user);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<ProfileResponse> {
    const normalizedEmail = dto.email.toLowerCase();
    const existing = await this.usersRepository.findOne({ where: { email: normalizedEmail } });
    if (existing && existing.id !== userId) {
      throw new ConflictException('Email is already registered');
    }

    const user = await this.usersService.findById(userId);
    user.firstName = dto.firstName.trim();
    user.lastName = dto.lastName.trim();
    user.name = `${user.firstName} ${user.lastName}`.trim();
    user.email = normalizedEmail;

    return this.toProfileResponse(await this.usersRepository.save(user));
  }

  async requestPasswordChange(
    userId: string,
    dto: RequestPasswordChangeDto,
  ): Promise<{ verificationId: string; maskedEmail: string }> {
    if (dto.newPassword !== dto.confirmNewPassword) {
      throw new BadRequestException('New password and confirmation do not match');
    }

    const user = await this.usersService.findById(userId);
    const validPassword = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!validPassword) {
      throw new UnauthorizedException('Failed to authenticate. Please try again.');
    }

    await this.passwordVerificationsRepository.update(
      { userId, consumedAt: IsNull() },
      { consumedAt: new Date() },
    );

    const otp = this.generateOtp();
    const verification = await this.passwordVerificationsRepository.save(
      this.passwordVerificationsRepository.create({
        userId,
        otpHash: await bcrypt.hash(otp, 12),
        newPasswordHash: await bcrypt.hash(dto.newPassword, 12),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        consumedAt: null,
      }),
    );

    await this.profileMailerService.sendPasswordVerification(user.email, otp, verification.id);

    return {
      verificationId: verification.id,
      maskedEmail: this.maskEmail(user.email),
    };
  }

  async verifyPasswordOtp(userId: string, dto: VerifyPasswordOtpDto): Promise<{ updated: true }> {
    const verification = await this.passwordVerificationsRepository.findOne({
      where: { id: dto.verificationId, userId, consumedAt: IsNull() },
    });

    if (!verification || verification.expiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('Failed to authenticate. Please try again.');
    }

    const validOtp = await bcrypt.compare(dto.otp, verification.otpHash);
    if (!validOtp) {
      throw new UnauthorizedException('Failed to authenticate. Please try again.');
    }

    const user = await this.usersService.findById(userId);
    user.passwordHash = verification.newPasswordHash;
    verification.consumedAt = new Date();

    await this.usersRepository.save(user);
    await this.passwordVerificationsRepository.save(verification);

    return { updated: true };
  }

  private async toProfileResponse(user: UserEntity): Promise<ProfileResponse> {
    const [fallbackFirstName, ...fallbackLastNameParts] = user.name.split(' ');
    const tier = await this.usersService.getActiveTier(user.id);

    return {
      id: user.id,
      firstName: user.firstName ?? fallbackFirstName ?? '',
      lastName: user.lastName ?? fallbackLastNameParts.join(' '),
      email: user.email,
      subscription: {
        tier,
        label: tier === 'paid' ? 'SpaceCraft Pro' : 'Free Explorer Plan',
        status: 'active',
      },
    };
  }

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private maskEmail(email: string): string {
    const [name, domain] = email.split('@');
    if (!domain) return email;
    return `${name.slice(0, 2)}***@${domain}`;
  }
}
