import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { SpaceItemDto } from './space-item.dto';

export class GenerateAiDesignDto {
  @ApiPropertyOptional({ type: [SpaceItemDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpaceItemDto)
  currentItems?: SpaceItemDto[];

  @ApiPropertyOptional({ type: [String], example: ['uploaded-image-id'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  roomPhotos?: string[];
}
