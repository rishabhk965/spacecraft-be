import { ItemDimensionUnit, ItemMaterialInterface, ItemShapeType } from '../../common/interfaces/item.interface';
import { SpaceItemInterface, SpaceItemVector } from '../../common/interfaces/space-item.interface';
export declare const SPATIAL_ENGINE_SYSTEM_INSTRUCTION = "You are a 3D Spatial Engine and collision-avoidance engine. You operate in a 10x10 meter room. For any item, return its primitive shape and realistic metric dimensions. For any list of items, provide a 'beautified' layout in JSON format. Ensure items are logically placed (e.g., chairs near tables, rugs on floor), calculate bounding boxes from item dimensions, keep at least 0.5 units of walking-path buffer between major furniture pieces, and do not overlap or clip. Output strictly valid JSON.";
export declare const SPATIAL_COLLISION_BUFFER = 0.5;
export declare const SPATIAL_ROOM_BOUNDS: {
    readonly minX: -5;
    readonly maxX: 5;
    readonly minZ: -5;
    readonly maxZ: 5;
};
export type PrimitiveShapeType = Extract<ItemShapeType, 'box' | 'cylinder' | 'sphere'>;
export interface SpatialDimensions {
    width: number;
    height: number;
    depth: number;
    unit: ItemDimensionUnit;
}
export interface SpatialItemShape {
    shapeType: PrimitiveShapeType;
    dimensions: SpatialDimensions;
    confidence: number;
    provider: 'gemini' | 'fallback';
}
export interface SpatialThemeInput {
    key?: string;
    name: string;
    focus: string;
    keyElements: string[];
    designSpecs?: {
        lighting?: string;
        colorPalette?: string[];
        texture?: string;
    };
}
export interface SpatialLayoutInput {
    theme: SpatialThemeInput;
    items: SpaceItemInterface[];
}
export interface SpatialEngineItem {
    name: string;
    shapeType?: PrimitiveShapeType;
    dimensions?: SpatialDimensions;
    position?: SpaceItemVector;
    rotation?: SpaceItemVector;
    material?: ItemMaterialInterface;
    confidence?: number;
    reasoning?: string;
}
export interface SpatialBeautifyResult {
    items: SpaceItemInterface[];
    verdict: SpatialDesignVerdict;
}
export interface SpatialRecommendation {
    name: string;
    reason: string;
}
export interface SpatialDesignVerdict {
    score: number;
    verdict: string;
    strengths: string[];
    issues: string[];
    improvements: string[];
}
