import { ConfigService } from '@nestjs/config';
import { getJwtSecret } from './jwt-secret.util';

describe('getJwtSecret', () => {
  it('uses configured JWT secrets when present', () => {
    const config = { get: jest.fn((key: string) => (key === 'JWT_ACCESS_SECRET' ? 'configured-secret' : undefined)) };

    expect(getJwtSecret(config as unknown as ConfigService, 'JWT_ACCESS_SECRET')).toBe('configured-secret');
  });

  it('allows development fallback secrets outside production', () => {
    const config = { get: jest.fn(() => undefined) };

    expect(getJwtSecret(config as unknown as ConfigService, 'JWT_REFRESH_SECRET')).toBe('dev-refresh-secret');
  });

  it('throws when production JWT secrets are missing', () => {
    const config = { get: jest.fn((key: string) => (key === 'NODE_ENV' ? 'production' : undefined)) };

    expect(() => getJwtSecret(config as unknown as ConfigService, 'JWT_ACCESS_SECRET')).toThrow(
      'JWT_ACCESS_SECRET must be set in production',
    );
  });
});
