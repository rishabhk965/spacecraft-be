import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { ThemesService } from './themes.service';
export declare class ThemeEngineService {
    private readonly themesService;
    constructor(themesService: ThemesService);
    getThemeById(themeId: string): Promise<ThemeEntity>;
    getThemeByKey(themeKey: string): Promise<ThemeEntity>;
    applyTheme(scene: SceneJsonInterface, theme: ThemeEntity): SceneJsonInterface;
    private applyObjectStyle;
    private getRoomColors;
    private getSpacingMultiplier;
    private preventObviousOverlaps;
}
