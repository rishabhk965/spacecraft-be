import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { SpacesService } from '../spaces/spaces.service';
import { UploadedImageFile, UploadedSpaceImage } from './image-upload.types';
export declare class ImageUploadService {
    private readonly assetsRepository;
    private readonly spacesService;
    private readonly configService;
    constructor(assetsRepository: Repository<SpaceAssetEntity>, spacesService: SpacesService, configService: ConfigService);
    uploadImages(spaceId: string, userId: string, files: UploadedImageFile[]): Promise<{
        imageIds: string[];
        status: 'uploaded';
        images: UploadedSpaceImage[];
    }>;
    findOwnedImages(spaceId: string, userId: string, imageIds: string[]): Promise<SpaceAssetEntity[]>;
    private validateImage;
    private storeImage;
}
