import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { AssetsService } from './assets.service';
import { CompleteAssetUploadDto } from './dto/complete-asset-upload.dto';
export declare class AssetsController {
    private readonly assetsService;
    constructor(assetsService: AssetsService);
    createUploadUrl(user: AuthUser, id: string, fileName?: string): Promise<ApiResponseDto<{
        storageKey: string;
        uploadUrl: string;
        method: string;
    }>>;
    complete(user: AuthUser, id: string, dto: CompleteAssetUploadDto): Promise<ApiResponseDto<import("../../database/entities/space-asset.entity").SpaceAssetEntity>>;
    list(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/space-asset.entity").SpaceAssetEntity[]>>;
}
