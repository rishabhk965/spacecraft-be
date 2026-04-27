import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { ThemesService } from './themes.service';
export declare class ThemesController {
    private readonly themesService;
    constructor(themesService: ThemesService);
    list(): Promise<ApiResponseDto<import("./dto/theme-response.dto").ThemeResponseDto[]>>;
    get(key: string): Promise<ApiResponseDto<import("./dto/theme-response.dto").ThemeResponseDto>>;
}
