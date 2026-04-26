import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class GenerateLayoutDto {
  @ApiPropertyOptional({ example: 'A compact workspace with a desk, chair, bookshelf, and reading lamp' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  prompt?: string;
}
