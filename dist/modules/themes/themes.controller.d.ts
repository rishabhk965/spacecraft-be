import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { ThemeEngineService } from './theme-engine.service';
export declare class ThemesController {
    private readonly themeEngineService;
    constructor(themeEngineService: ThemeEngineService);
    list(): ApiResponseDto<import("../../common/interfaces/theme.interface").ThemeDefinitionInterface[]>;
    get(key: string): ApiResponseDto<import("../../common/interfaces/theme.interface").ThemeDefinitionInterface>;
}
