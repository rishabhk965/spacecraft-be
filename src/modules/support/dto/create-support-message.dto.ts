import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateSupportMessageDto {
  @ApiProperty({ example: 'How do I generate a new 3D view?' })
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  message: string;
}
