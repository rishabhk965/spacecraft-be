import { SpaceEntity } from './space.entity';
export type SpaceAssetType = 'room-image' | 'reference-image' | 'generated-preview';
export declare class SpaceAssetEntity {
    id: string;
    space: SpaceEntity;
    spaceId: string;
    assetType: SpaceAssetType;
    storageKey: string;
    url: string;
    metadata: Record<string, unknown>;
    createdAt: Date;
}
