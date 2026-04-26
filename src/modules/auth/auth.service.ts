import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from '../../database/entities/user.entity';
import { UsersService } from '../users/users.service';
import { AuthTokens } from './auth.types';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<{ user: UserEntity; tokens: AuthTokens }> {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.usersService.create({
      email: dto.email.toLowerCase(),
      name: dto.name,
      passwordHash,
    });

    return { user, tokens: await this.issueTokens(user) };
  }

  async login(dto: LoginDto): Promise<{ user: UserEntity; tokens: AuthTokens }> {
    const user = await this.usersService.findByEmail(dto.email.toLowerCase());
    const validPassword = user ? await bcrypt.compare(dto.password, user.passwordHash) : false;
    if (!user || !validPassword) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return { user, tokens: await this.issueTokens(user) };
  }

  async refresh(userId: string, email: string): Promise<AuthTokens> {
    return this.issueTokens({ id: userId, email } as UserEntity);
  }

  private async issueTokens(user: UserEntity): Promise<AuthTokens> {
    const payload = { id: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('JWT_ACCESS_SECRET') ?? 'dev-access-secret',
      expiresIn: '15m',
    });
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET') ?? 'dev-refresh-secret',
      expiresIn: '30d',
    });
    return { accessToken, refreshToken };
  }
}
