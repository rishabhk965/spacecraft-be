import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateSpaceDto {
  @ApiProperty({ example: 'Living Room Refresh' })
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name: string;

  @ApiPropertyOptional({ example: 'South-facing apartment living room' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}
