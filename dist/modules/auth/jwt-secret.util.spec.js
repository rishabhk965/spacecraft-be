"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jwt_secret_util_1 = require("./jwt-secret.util");
describe('getJwtSecret', () => {
    it('uses configured JWT secrets when present', () => {
        const config = { get: jest.fn((key) => (key === 'JWT_ACCESS_SECRET' ? 'configured-secret' : undefined)) };
        expect((0, jwt_secret_util_1.getJwtSecret)(config, 'JWT_ACCESS_SECRET')).toBe('configured-secret');
    });
    it('allows development fallback secrets outside production', () => {
        const config = { get: jest.fn(() => undefined) };
        expect((0, jwt_secret_util_1.getJwtSecret)(config, 'JWT_REFRESH_SECRET')).toBe('dev-refresh-secret');
    });
    it('throws when production JWT secrets are missing', () => {
        const config = { get: jest.fn((key) => (key === 'NODE_ENV' ? 'production' : undefined)) };
        expect(() => (0, jwt_secret_util_1.getJwtSecret)(config, 'JWT_ACCESS_SECRET')).toThrow('JWT_ACCESS_SECRET must be set in production');
    });
});
//# sourceMappingURL=jwt-secret.util.spec.js.map