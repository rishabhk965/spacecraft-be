import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFurnitureInputDto {
  @ApiProperty({ example: 'Three-seat grey sofa' })
  @IsString()
  @MaxLength(160)
  label: string;

  @ApiPropertyOptional({ example: ['sofa', 'fabric', 'large'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
