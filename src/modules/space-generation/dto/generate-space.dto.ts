import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, MaxLength } from 'class-validator';

export class GenerateSpaceDto {
  @ApiPropertyOptional({ example: 'A calm private office with natural light and a reading corner' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({ example: ['office chair', 'desk', 'bookshelf'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  items?: string[];

  @ApiPropertyOptional({ example: 'modern' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  theme?: string;

  @ApiProperty({ example: ['image-id-1', 'image-id-2'] })
  @IsArray()
  @IsString({ each: true })
  imageIds: string[] = [];
}
