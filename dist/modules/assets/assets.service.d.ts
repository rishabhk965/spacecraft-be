import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { SpacesService } from '../spaces/spaces.service';
import { CompleteAssetUploadDto } from './dto/complete-asset-upload.dto';
export declare class AssetsService {
    private readonly assetsRepository;
    private readonly spacesService;
    private readonly configService;
    constructor(assetsRepository: Repository<SpaceAssetEntity>, spacesService: SpacesService, configService: ConfigService);
    createUploadUrl(spaceId: string, userId: string, fileName: string): Promise<{
        storageKey: string;
        uploadUrl: string;
        method: string;
    }>;
    completeUpload(spaceId: string, userId: string, dto: CompleteAssetUploadDto): Promise<SpaceAssetEntity>;
    list(spaceId: string, userId: string): Promise<SpaceAssetEntity[]>;
}
