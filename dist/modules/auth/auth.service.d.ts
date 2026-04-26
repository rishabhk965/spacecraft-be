import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { AuthProfile, AuthTokens } from './auth.types';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService);
    register(dto: RegisterDto): Promise<{
        user: AuthProfile;
        tokens: AuthTokens;
    }>;
    login(dto: LoginDto): Promise<{
        user: AuthProfile;
        tokens: AuthTokens;
    }>;
    refresh(userId: string, email: string): Promise<AuthTokens>;
    private issueTokens;
    private toAuthProfile;
}
