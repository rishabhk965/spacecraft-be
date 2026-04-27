import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class GenerateTrialSpaceDto {
  @ApiPropertyOptional({ example: 'A calm reading lounge with warm light and storage' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({ example: ['curved sofa', 'coffee table', 'floor lamp'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  items?: string[];

  @ApiPropertyOptional({ example: 'modern' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  theme?: string;

  @ApiPropertyOptional({ example: '11111111-1111-4111-8111-111111111111' })
  @IsOptional()
  @IsUUID()
  themeId?: string;

  @ApiPropertyOptional({ example: ['living-room-reference.png'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imageNames?: string[];
}
