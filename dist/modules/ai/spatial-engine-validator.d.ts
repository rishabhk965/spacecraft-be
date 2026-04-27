import { SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import { SpatialDesignVerdict, SpatialItemShape, SpatialRecommendation } from './spatial-engine.types';
export declare function parseStrictJson<T>(text: string): T;
export declare function fallbackShapeForItem(itemName: string): Pick<SpatialItemShape, 'shapeType' | 'dimensions'>;
export declare function normalizeItemShape(itemName: string, value: unknown, provider?: 'gemini' | 'fallback'): SpatialItemShape;
export declare function normalizeEnrichedItems(values: unknown[], existingItems?: SpaceItemInterface[]): SpaceItemInterface[];
export declare function fallbackBeautifiedItems(items: SpaceItemInterface[]): SpaceItemInterface[];
export declare function normalizeRecommendations(value: unknown, fallbackNames: string[], themeName: string): SpatialRecommendation[];
export declare function normalizeDesignVerdict(value: unknown): SpatialDesignVerdict;
