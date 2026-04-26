import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
export interface SpatialLayoutHint {
    itemType: string;
    position: {
        x: number;
        y: number;
        z: number;
        unit: 'm' | 'cm';
    };
    confidence: number;
    reason: string;
}
export interface SpaceZoneInsight {
    key: string;
    label: string;
    itemTypes: string[];
}
export interface SpaceVisionAnalysis {
    detectedItems: ItemDefinitionInterface[];
    spatialLayout: SpatialLayoutHint[];
    roomType: string;
    theme: string;
    zones: SpaceZoneInsight[];
    renderBlueprint: {
        confidence: number;
        notes: string[];
    };
}
