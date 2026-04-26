export interface AuthUser {
    id: string;
    email: string;
    tokenType: 'access' | 'refresh';
}
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
export interface AuthProfile {
    id: string;
    email: string;
    name: string;
    firstName: string | null;
    lastName: string | null;
}
