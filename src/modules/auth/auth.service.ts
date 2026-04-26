import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from '../../database/entities/user.entity';
import { UsersService } from '../users/users.service';
import { AuthProfile, AuthTokens } from './auth.types';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { getJwtSecret } from './jwt-secret.util';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<{ user: AuthProfile; tokens: AuthTokens }> {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.usersService.create({
      email: dto.email.toLowerCase(),
      name: dto.name,
      passwordHash,
    });

    return { user: this.toAuthProfile(user), tokens: await this.issueTokens(user) };
  }

  async login(dto: LoginDto): Promise<{ user: AuthProfile; tokens: AuthTokens }> {
    const user = await this.usersService.findByEmail(dto.email.toLowerCase());
    const validPassword = user ? await bcrypt.compare(dto.password, user.passwordHash) : false;
    if (!user || !validPassword) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return { user: this.toAuthProfile(user), tokens: await this.issueTokens(user) };
  }

  async refresh(userId: string, email: string): Promise<AuthTokens> {
    return this.issueTokens({ id: userId, email } as UserEntity);
  }

  private async issueTokens(user: UserEntity): Promise<AuthTokens> {
    const basePayload = { id: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync({ ...basePayload, tokenType: 'access' }, {
      secret: getJwtSecret(this.configService, 'JWT_ACCESS_SECRET'),
      expiresIn: '15m',
    });
    const refreshToken = await this.jwtService.signAsync({ ...basePayload, tokenType: 'refresh' }, {
      secret: getJwtSecret(this.configService, 'JWT_REFRESH_SECRET'),
      expiresIn: '30d',
    });
    return { accessToken, refreshToken };
  }

  private toAuthProfile(user: UserEntity): AuthProfile {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
}
