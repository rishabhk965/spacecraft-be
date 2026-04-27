export type SceneObjectCategory = 'sofa' | 'bed' | 'desk' | 'chair' | 'table' | 'plant' | 'lamp' | 'rug' | 'shelf' | 'decor' | 'unknown';
export interface Vector3Interface {
    x: number;
    y: number;
    z: number;
}
export interface SceneMaterialInterface {
    color: string;
    finish: 'matte' | 'gloss' | 'fabric' | 'wood' | 'metal';
}
export interface SceneObjectInterface {
    id: string;
    category: SceneObjectCategory;
    label: string;
    shapeType?: 'box' | 'cylinder' | 'sphere';
    position: Vector3Interface;
    rotation: Vector3Interface;
    scale: Vector3Interface;
    material: SceneMaterialInterface;
    confidence: number;
    source: 'vision' | 'user' | 'theme' | 'recommendation';
}
export interface SceneConstraintInterface {
    type: 'walkway' | 'wall-clearance' | 'no-overlap';
    objectIds?: string[];
    description: string;
}
export interface SceneRoomInterface {
    width: number;
    depth: number;
    height: number;
    layoutConfidence: number;
    wallColor: string;
    floorMaterial: string;
}
export interface SceneJsonInterface {
    room: SceneRoomInterface;
    objects: SceneObjectInterface[];
    constraints: SceneConstraintInterface[];
    theme: {
        activeThemeKey: string | null;
        appliedAt: string | null;
    };
    recommendationContext: {
        acceptedIds: string[];
        rejectedIds: string[];
    };
}
