import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsObject, IsOptional, IsString } from 'class-validator';
import { SpaceAssetType } from '../../../database/entities/space-asset.entity';

export class CompleteAssetUploadDto {
  @ApiProperty({ example: 'room-image' })
  @IsIn(['room-image', 'reference-image', 'generated-preview'])
  assetType: SpaceAssetType;

  @ApiProperty({ example: 'spaces/space-id/asset.jpg' })
  @IsString()
  storageKey: string;

  @ApiProperty({ example: 'http://localhost:9000/spacecraft-assets/spaces/space-id/asset.jpg' })
  @IsString()
  url: string;

  @ApiPropertyOptional({ example: { width: 1200, height: 800 } })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
