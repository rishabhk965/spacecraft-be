import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { SpaceItemDto } from './space-item.dto';

export class UpdateSpaceItemsDto {
  @ApiProperty({ type: [SpaceItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpaceItemDto)
  items: SpaceItemDto[];
}
