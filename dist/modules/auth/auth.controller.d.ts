import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthService } from './auth.service';
import { AuthUser } from './auth.types';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<ApiResponseDto<{
        user: import("./auth.types").AuthProfile;
        tokens: import("./auth.types").AuthTokens;
    }>>;
    login(dto: LoginDto): Promise<ApiResponseDto<{
        user: import("./auth.types").AuthProfile;
        tokens: import("./auth.types").AuthTokens;
    }>>;
    refresh(user: AuthUser): Promise<ApiResponseDto<import("./auth.types").AuthTokens>>;
    logout(): ApiResponseDto<null>;
    me(user: AuthUser): ApiResponseDto<AuthUser>;
}
