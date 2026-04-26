import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ThemeDefinitionInterface } from '../../common/interfaces/theme.interface';
export declare class ThemeEngineService {
    listThemes(): ThemeDefinitionInterface[];
    getTheme(key: string): ThemeDefinitionInterface;
    applyTheme(scene: SceneJsonInterface, themeKey: string): SceneJsonInterface;
    private applyObjectStyle;
    private preventObviousOverlaps;
}
