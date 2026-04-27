import { ThemeDesignSpecs } from '../../database/entities/theme.entity';
export interface DefaultThemeSeed {
    id: string;
    key: string;
    name: string;
    focus: string;
    keyElements: string[];
    designSpecs: ThemeDesignSpecs;
}
export declare const DEFAULT_THEME_SEEDS: DefaultThemeSeed[];
export declare const LEGACY_THEME_KEY_MAP: Record<string, string>;
