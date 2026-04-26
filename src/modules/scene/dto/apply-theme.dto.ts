import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ApplyThemeDto {
  @ApiProperty({ example: 'modern' })
  @IsString()
  themeKey: string;
}
