import { ConfigService } from '@nestjs/config';

export function getJwtSecret(configService: ConfigService, key: 'JWT_ACCESS_SECRET' | 'JWT_REFRESH_SECRET'): string {
  const secret = configService.get<string>(key);
  if (secret) {
    return secret;
  }

  if (configService.get<string>('NODE_ENV') === 'production') {
    throw new Error(`${key} must be set in production`);
  }

  return key === 'JWT_ACCESS_SECRET' ? 'dev-access-secret' : 'dev-refresh-secret';
}
