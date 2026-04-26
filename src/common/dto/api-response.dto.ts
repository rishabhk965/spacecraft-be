import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty()
  message: string;

  @ApiProperty()
  data: T;

  constructor(message: string, data: T) {
    this.message = message;
    this.data = data;
  }
}
