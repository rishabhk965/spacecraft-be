import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'designer@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Ada Designer' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'strong-password' })
  @IsString()
  @MinLength(8)
  password: string;
}
