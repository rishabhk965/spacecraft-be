import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { SpacesService } from '../spaces/spaces.service';
import { CompleteAssetUploadDto } from './dto/complete-asset-upload.dto';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(SpaceAssetEntity)
    private readonly assetsRepository: Repository<SpaceAssetEntity>,
    private readonly spacesService: SpacesService,
    private readonly configService: ConfigService,
  ) {}

  async createUploadUrl(spaceId: string, userId: string, fileName: string) {
    await this.spacesService.findOwned(spaceId, userId);
    const safeFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, '-');
    const storageKey = `spaces/${spaceId}/${Date.now()}-${safeFileName}`;
    const bucket = this.configService.get<string>('STORAGE_BUCKET') ?? 'spacecraft-assets';
    const endpoint = this.configService.get<string>('STORAGE_ENDPOINT') ?? 'http://localhost:9000';

    return {
      storageKey,
      uploadUrl: `${endpoint}/${bucket}/${storageKey}`,
      method: 'PUT',
    };
  }

  async completeUpload(
    spaceId: string,
    userId: string,
    dto: CompleteAssetUploadDto,
  ): Promise<SpaceAssetEntity> {
    await this.spacesService.findOwned(spaceId, userId);
    return this.assetsRepository.save(
      this.assetsRepository.create({
        spaceId,
        assetType: dto.assetType,
        storageKey: dto.storageKey,
        url: dto.url,
        metadata: dto.metadata ?? {},
      }),
    );
  }

  async list(spaceId: string, userId: string): Promise<SpaceAssetEntity[]> {
    await this.spacesService.findOwned(spaceId, userId);
    return this.assetsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
  }
}
