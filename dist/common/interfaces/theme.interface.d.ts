import { SceneObjectCategory } from './scene.interface';
export type ImpactLevel = 'low' | 'medium' | 'high';
export interface ThemeDefinitionInterface {
    key: string;
    name: string;
    palette: {
        primary: string;
        secondary: string;
        accent: string;
        wall: string;
        floor: string;
    };
    layoutRules: {
        spacing: 'compact' | 'balanced' | 'airy';
        focalPoint: 'window' | 'desk' | 'seating' | 'bed';
    };
    furnitureStyleRules: Partial<Record<SceneObjectCategory, string>>;
    decorativeElements: Array<{
        category: SceneObjectCategory;
        label: string;
        reason: string;
        impact: ImpactLevel;
    }>;
}
