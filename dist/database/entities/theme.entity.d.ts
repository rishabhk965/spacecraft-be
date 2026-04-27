import { SpaceEntity } from './space.entity';
export interface ThemeDesignSpecs {
    lighting: string;
    colorPalette: string[];
    texture: string;
}
export declare class ThemeEntity {
    id: string;
    key: string;
    name: string;
    focus: string;
    keyElements: string[];
    designSpecs: ThemeDesignSpecs;
    spaces: SpaceEntity[];
    createdAt: Date;
    updatedAt: Date;
}
