import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthUser } from './auth.types';
import { getJwtSecret } from './jwt-secret.util';

interface RequestWithUser {
  headers: {
    authorization?: string;
  };
  user?: AuthUser;
}

@Injectable()
export class JwtRefreshGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const token = request.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      throw new UnauthorizedException('Missing refresh token');
    }

    try {
      request.user = await this.jwtService.verifyAsync<AuthUser>(token, {
        secret: getJwtSecret(this.configService, 'JWT_REFRESH_SECRET'),
      });
      if (request.user.tokenType !== 'refresh') {
        throw new UnauthorizedException('Invalid refresh token');
      }
      return true;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
