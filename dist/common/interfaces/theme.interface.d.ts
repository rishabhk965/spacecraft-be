export type ImpactLevel = 'low' | 'medium' | 'high';
export interface ThemeDesignSpecsInterface {
    lighting: string;
    colorPalette: string[];
    texture: string;
}
export interface ThemeDefinitionInterface {
    id: string;
    key: string;
    name: string;
    focus: string;
    keyElements: string[];
    designSpecs: ThemeDesignSpecsInterface;
}
