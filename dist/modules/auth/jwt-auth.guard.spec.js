"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("./jwt-auth.guard");
const jwt_refresh_guard_1 = require("./jwt-refresh.guard");
function createContext(authorization) {
    return {
        switchToHttp: () => ({
            getRequest: () => ({ headers: { authorization } }),
        }),
    };
}
describe('JWT guards', () => {
    const config = { get: jest.fn((key) => (key === 'JWT_ACCESS_SECRET' ? 'access' : 'refresh')) };
    it('accepts access tokens in the access guard', async () => {
        const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'access' }) };
        const guard = new jwt_auth_guard_1.JwtAuthGuard(jwt, config);
        await expect(guard.canActivate(createContext('Bearer token'))).resolves.toBe(true);
        expect(jwt.verifyAsync).toHaveBeenCalledWith('token', { secret: 'access' });
    });
    it('rejects refresh tokens in the access guard', async () => {
        const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'refresh' }) };
        const guard = new jwt_auth_guard_1.JwtAuthGuard(jwt, config);
        await expect(guard.canActivate(createContext('Bearer token'))).rejects.toThrow(common_1.UnauthorizedException);
    });
    it('accepts refresh tokens in the refresh guard', async () => {
        const jwt = { verifyAsync: jest.fn().mockResolvedValue({ id: 'user-1', email: 'a@b.com', tokenType: 'refresh' }) };
        const guard = new jwt_refresh_guard_1.JwtRefreshGuard(jwt, config);
        await expect(guard.canActivate(createContext('Bearer refresh-token'))).resolves.toBe(true);
        expect(jwt.verifyAsync).toHaveBeenCalledWith('refresh-token', { secret: 'refresh' });
    });
});
//# sourceMappingURL=jwt-auth.guard.spec.js.map