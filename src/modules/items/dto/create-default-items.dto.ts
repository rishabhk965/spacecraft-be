import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';
import { DEFAULT_SPACE_TYPES, DefaultSpaceType } from '../default-item-library';

export class CreateDefaultItemsDto {
  @ApiProperty({ enum: DEFAULT_SPACE_TYPES, example: 'private-office-cabin' })
  @IsIn(DEFAULT_SPACE_TYPES)
  spaceType: DefaultSpaceType;
}
