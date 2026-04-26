import { SpaceAssetType } from '../../../database/entities/space-asset.entity';
export declare class CompleteAssetUploadDto {
    assetType: SpaceAssetType;
    storageKey: string;
    url: string;
    metadata?: Record<string, unknown>;
}
