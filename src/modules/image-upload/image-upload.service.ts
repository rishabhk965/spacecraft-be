import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { In, Repository } from 'typeorm';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { SpacesService } from '../spaces/spaces.service';
import { UploadedImageFile, UploadedSpaceImage } from './image-upload.types';

const MAX_IMAGES_PER_SPACE = 6;
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

@Injectable()
export class ImageUploadService {
  constructor(
    @InjectRepository(SpaceAssetEntity)
    private readonly assetsRepository: Repository<SpaceAssetEntity>,
    private readonly spacesService: SpacesService,
    private readonly configService: ConfigService,
  ) {}

  async uploadImages(
    spaceId: string,
    userId: string,
    files: UploadedImageFile[],
  ): Promise<{ imageIds: string[]; status: 'uploaded'; images: UploadedSpaceImage[] }> {
    await this.spacesService.findOwned(spaceId, userId);
    if (!files.length) {
      throw new BadRequestException('At least one image is required');
    }

    const existingCount = await this.assetsRepository.count({ where: { spaceId, assetType: 'room-image' } });
    if (existingCount + files.length > MAX_IMAGES_PER_SPACE) {
      throw new BadRequestException(`A space can have at most ${MAX_IMAGES_PER_SPACE} images`);
    }

    files.forEach((file) => this.validateImage(file));
    const savedImages = await Promise.all(files.map((file) => this.storeImage(spaceId, file)));
    const imageIds = savedImages.map((image) => image.id);

    return { imageIds, status: 'uploaded', images: savedImages.map(toUploadedSpaceImage) };
  }

  async findOwnedImages(spaceId: string, userId: string, imageIds: string[]): Promise<SpaceAssetEntity[]> {
    await this.spacesService.findOwned(spaceId, userId);
    if (!imageIds.length) {
      return [];
    }

    const images = await this.assetsRepository.find({
      where: { id: In(imageIds), spaceId, assetType: 'room-image' },
      order: { createdAt: 'ASC' },
    });
    if (images.length !== imageIds.length) {
      throw new BadRequestException('One or more images do not belong to this space');
    }
    return images;
  }

  private validateImage(file: UploadedImageFile): void {
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype as (typeof ALLOWED_IMAGE_TYPES)[number])) {
      throw new BadRequestException('Only jpg, png, and webp images are supported');
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      throw new BadRequestException('Each image must be 5MB or smaller');
    }
  }

  private async storeImage(spaceId: string, file: UploadedImageFile): Promise<SpaceAssetEntity> {
    const storageRoot = this.configService.get<string>('LOCAL_UPLOAD_DIR') ?? 'uploads';
    const safeFileName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-');
    const storageKey = `spaces/${spaceId}/images/${Date.now()}-${safeFileName}`;
    const absolutePath = join(process.cwd(), storageRoot, storageKey);
    await mkdir(join(absolutePath, '..'), { recursive: true });
    await writeFile(absolutePath, file.buffer);

    return this.assetsRepository.save(
      this.assetsRepository.create({
        spaceId,
        assetType: 'room-image',
        storageKey,
        url: `/uploads/${storageKey}`,
        metadata: {
          originalName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
          source: 'image-upload-module',
        },
      }),
    );
  }
}

function toUploadedSpaceImage(asset: SpaceAssetEntity): UploadedSpaceImage {
  return {
    id: asset.id,
    storageKey: asset.storageKey,
    url: asset.url,
    mimeType: String(asset.metadata.mimeType ?? ''),
    size: Number(asset.metadata.size ?? 0),
  };
}
