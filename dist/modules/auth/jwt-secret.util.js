"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJwtSecret = getJwtSecret;
function getJwtSecret(configService, key) {
    const secret = configService.get(key);
    if (secret) {
        return secret;
    }
    if (configService.get('NODE_ENV') === 'production') {
        throw new Error(`${key} must be set in production`);
    }
    return key === 'JWT_ACCESS_SECRET' ? 'dev-access-secret' : 'dev-refresh-secret';
}
//# sourceMappingURL=jwt-secret.util.js.map