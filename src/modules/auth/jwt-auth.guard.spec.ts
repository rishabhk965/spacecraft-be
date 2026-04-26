import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtRefreshGuard } from './jwt-refresh.guard';

function createContext(authorization?: string): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ headers: { authorization } }),
    }),
  } as ExecutionContext;
}

describe('JWT guards', () => {
  const config = { get: jest.fn((key: string) => (key === 'JWT_ACCESS_SECRET' ? 'access' : 'refresh')) } as unknown as ConfigService;

  it('accepts access tokens in the access guard', async () => {
    const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'access' }) };
    const guard = new JwtAuthGuard(jwt as unknown as JwtService, config);

    await expect(guard.canActivate(createContext('Bearer token'))).resolves.toBe(true);
    expect(jwt.verifyAsync).toHaveBeenCalledWith('token', { secret: 'access' });
  });

  it('rejects refresh tokens in the access guard', async () => {
    const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'refresh' }) };
    const guard = new JwtAuthGuard(jwt as unknown as JwtService, config);

    await expect(guard.canActivate(createContext('Bearer token'))).rejects.toThrow(UnauthorizedException);
  });

  it('accepts refresh tokens in the refresh guard', async () => {
    const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'refresh' }) };
    const guard = new JwtRefreshGuard(jwt as unknown as JwtService, config);

    await expect(guard.canActivate(createContext('Bearer refresh-token'))).resolves.toBe(true);
    expect(jwt.verifyAsync).toHaveBeenCalledWith('refresh-token', { secret: 'refresh' });
  });
});
