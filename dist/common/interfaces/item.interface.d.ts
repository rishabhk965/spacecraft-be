export declare const ITEM_CATEGORIES: readonly ["furniture", "room-structure", "decor", "utility", "fixture"];
export type ItemCategory = (typeof ITEM_CATEGORIES)[number];
export declare const ITEM_SHAPE_TYPES: readonly ["box", "cylinder", "sphere", "custom-mesh"];
export type ItemShapeType = (typeof ITEM_SHAPE_TYPES)[number];
export declare const ITEM_RENDER_MODES: readonly ["primitive", "mesh-placeholder", "lod-model"];
export type ItemRenderMode = (typeof ITEM_RENDER_MODES)[number];
export declare const ITEM_ROTATION_UNITS: readonly ["deg", "rad"];
export type ItemRotationUnit = (typeof ITEM_ROTATION_UNITS)[number];
export declare const ITEM_DIMENSION_UNITS: readonly ["m", "cm"];
export type ItemDimensionUnit = (typeof ITEM_DIMENSION_UNITS)[number];
export interface ItemDimensionsInterface {
    width: number;
    height: number;
    depth: number;
    unit: ItemDimensionUnit;
}
export interface ItemPositionInterface {
    x: number;
    y: number;
    z: number;
    unit: ItemDimensionUnit;
}
export interface ItemRotationInterface {
    x: number;
    y: number;
    z: number;
    unit: ItemRotationUnit;
}
export interface ItemRenderMetadataInterface {
    shapeType: ItemShapeType;
    renderMode: ItemRenderMode;
    isInteractable: boolean;
}
export interface ItemMaterialInterface {
    color?: string;
    finish?: 'matte' | 'gloss' | 'fabric' | 'wood' | 'metal';
    textureKey?: string;
}
export interface ItemMetaInterface {
    description?: string;
    grouping?: string;
    layoutHints?: string[];
    material?: ItemMaterialInterface;
    physics?: Record<string, string | number | boolean>;
    llm?: {
        provider?: string;
        confidence?: number;
        promptVersion?: string;
    };
    [key: string]: unknown;
}
export interface ItemDefinitionInterface {
    type: string;
    name?: string | null;
    category: ItemCategory;
    dimensions: ItemDimensionsInterface;
    position: ItemPositionInterface;
    rotation: ItemRotationInterface;
    shapeType: ItemShapeType;
    renderMode: ItemRenderMode;
    isInteractable: boolean;
    meta: ItemMetaInterface;
}
