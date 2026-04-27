import { ItemDimensionUnit, ItemMaterialInterface } from './item.interface';
export type SpaceItemVector = [number, number, number];
export type SpaceItemPrimitiveShape = 'box' | 'cylinder' | 'sphere';
export interface SpaceItemDimensionsInterface {
    width: number;
    height: number;
    depth: number;
    unit: ItemDimensionUnit;
}
export interface SpaceItemAiMetadataInterface {
    provider: 'gemini' | 'fallback' | 'mock';
    promptVersion: string;
    reasoning?: string;
}
export interface SpaceItemCollisionInterface {
    buffer: number;
    adjusted: boolean;
    overlapsResolved: number;
}
export interface SpaceItemInterface {
    name: string;
    position: SpaceItemVector;
    rotation: SpaceItemVector;
    shapeType?: SpaceItemPrimitiveShape;
    dimensions?: SpaceItemDimensionsInterface;
    material?: ItemMaterialInterface;
    mass?: number;
    isDraggable?: boolean;
    confidence?: number;
    collision?: SpaceItemCollisionInterface;
    ai?: SpaceItemAiMetadataInterface;
}
export interface AiDesignRecommendationInterface {
    name: string;
    reason: string;
}
export interface AiDesignLayoutInterface {
    name: string;
    coords: SpaceItemVector;
    rotation: SpaceItemVector;
    dimensions: SpaceItemDimensionsInterface;
    shapeType: SpaceItemPrimitiveShape;
    material?: ItemMaterialInterface;
    mass: number;
    isDraggable: boolean;
    collision: SpaceItemCollisionInterface;
}
export interface AiDesignInsightInterface {
    verdict: string;
    score?: number;
    strengths?: string[];
    issues?: string[];
    improvements: string[];
    recommendations: AiDesignRecommendationInterface[];
    layout: AiDesignLayoutInterface[];
}
