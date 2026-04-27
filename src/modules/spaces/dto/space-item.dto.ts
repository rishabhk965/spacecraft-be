import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsIn, IsNumber, IsObject, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { SpaceItemInterface, SpaceItemVector } from '../../../common/interfaces/space-item.interface';

export class SpaceItemDto implements SpaceItemInterface {
  @ApiProperty({ example: 'Warm Stand Lamp' })
  @IsString()
  @MaxLength(120)
  name: string;

  @ApiProperty({ example: [1.2, 0, -0.8], minItems: 3, maxItems: 3 })
  @IsArray()
  @ArrayMinSize(3)
  @ArrayMaxSize(3)
  @IsNumber({}, { each: true })
  position: SpaceItemVector;

  @ApiProperty({ example: [0, 0.4, 0], minItems: 3, maxItems: 3 })
  @IsArray()
  @ArrayMinSize(3)
  @ArrayMaxSize(3)
  @IsNumber({}, { each: true })
  rotation: SpaceItemVector;

  @ApiProperty({ example: 'cylinder', required: false })
  @IsOptional()
  @IsIn(['box', 'cylinder', 'sphere'])
  shapeType?: SpaceItemInterface['shapeType'];

  @ApiProperty({ example: { width: 0.3, height: 1.4, depth: 0.3, unit: 'm' }, required: false })
  @IsOptional()
  @IsObject()
  dimensions?: SpaceItemInterface['dimensions'];

  @ApiProperty({ example: { color: '#94A3B8', finish: 'matte' }, required: false })
  @IsOptional()
  @IsObject()
  material?: SpaceItemInterface['material'];

  @ApiProperty({ example: 2, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  mass?: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isDraggable?: boolean;

  @ApiProperty({ example: 0.82, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  confidence?: number;

  @ApiProperty({ example: { provider: 'gemini', promptVersion: 'spatial-engine-v1' }, required: false })
  @IsOptional()
  @IsObject()
  ai?: SpaceItemInterface['ai'];

  @ApiProperty({ example: { buffer: 0.5, adjusted: false, overlapsResolved: 0 }, required: false })
  @IsOptional()
  @IsObject()
  collision?: SpaceItemInterface['collision'];
}
