import { ConfigService } from '@nestjs/config';
export declare function getJwtSecret(configService: ConfigService, key: 'JWT_ACCESS_SECRET' | 'JWT_REFRESH_SECRET'): string;
