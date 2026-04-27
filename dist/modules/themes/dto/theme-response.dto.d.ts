export declare class ThemeDesignSpecsDto {
    lighting: string;
    colorPalette: string[];
    texture: string;
}
export declare class ThemeResponseDto {
    id: string;
    key: string;
    name: string;
    focus: string;
    keyElements: string[];
    designSpecs: ThemeDesignSpecsDto;
}
