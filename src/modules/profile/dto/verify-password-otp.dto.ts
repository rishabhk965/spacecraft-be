import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, Length } from 'class-validator';

export class VerifyPasswordOtpDto {
  @ApiProperty({ example: '6f75f3ba-7e1b-4b6c-8f13-d728d3f39186' })
  @IsUUID()
  verificationId: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  @Length(6, 6)
  otp: string;
}
