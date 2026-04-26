import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsIn, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import {
  ITEM_CATEGORIES,
  ITEM_RENDER_MODES,
  ITEM_SHAPE_TYPES,
  ItemCategory,
  ItemDimensionsInterface,
  ItemMetaInterface,
  ItemPositionInterface,
  ItemRenderMode,
  ItemRotationInterface,
  ItemShapeType,
} from '../../../common/interfaces/item.interface';

export class CreateItemDto {
  @ApiProperty({ example: 'space-uuid' })
  @IsString()
  spaceId: string;

  @ApiProperty({ example: 'office-chair' })
  @IsString()
  @MaxLength(80)
  type: string;

  @ApiPropertyOptional({ example: 'Ergonomic office chair' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  name?: string;

  @ApiProperty({ enum: ITEM_CATEGORIES, example: 'furniture' })
  @IsIn(ITEM_CATEGORIES)
  category: ItemCategory;

  @ApiProperty({ example: { width: 0.5, height: 1, depth: 0.5, unit: 'm' } })
  @IsObject()
  dimensions: ItemDimensionsInterface;

  @ApiProperty({ example: { x: 1, y: 0, z: -0.5, unit: 'm' } })
  @IsObject()
  position: ItemPositionInterface;

  @ApiPropertyOptional({ example: { x: 0, y: 90, z: 0, unit: 'deg' } })
  @IsOptional()
  @IsObject()
  rotation?: ItemRotationInterface;

  @ApiProperty({ enum: ITEM_SHAPE_TYPES, example: 'box' })
  @IsIn(ITEM_SHAPE_TYPES)
  shapeType: ItemShapeType;

  @ApiProperty({ enum: ITEM_RENDER_MODES, example: 'primitive' })
  @IsIn(ITEM_RENDER_MODES)
  renderMode: ItemRenderMode;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isInteractable?: boolean;

  @ApiPropertyOptional({ example: { grouping: 'workspace-zone' } })
  @IsOptional()
  @IsObject()
  meta?: ItemMetaInterface;
}
