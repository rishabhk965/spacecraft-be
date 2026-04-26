import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class RequestPasswordChangeDto {
  @ApiProperty({ example: 'current-password' })
  @IsString()
  @MinLength(8)
  currentPassword: string;

  @ApiProperty({ example: 'new-strong-password' })
  @IsString()
  @MinLength(8)
  newPassword: string;

  @ApiProperty({ example: 'new-strong-password' })
  @IsString()
  @MinLength(8)
  confirmNewPassword: string;
}
