import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class ThemeDesignSpecsDto {
  @ApiProperty({ example: 'Warm, low-level (lamps, fairy lights)' })
  @Expose()
  lighting: string;

  @ApiProperty({ example: ['#A45A52', '#2D4B32', '#F2D2BD'] })
  @Expose()
  colorPalette: string[];

  @ApiProperty({ example: 'Soft & layered (velvet, faux fur)' })
  @Expose()
  texture: string;
}

export class ThemeResponseDto {
  @ApiProperty({ example: '11111111-1111-4111-8111-111111111111' })
  @Expose()
  id: string;

  @ApiProperty({ example: 'cozy-nook' })
  @Expose()
  key: string;

  @ApiProperty({ example: 'The Cozy Nook' })
  @Expose()
  name: string;

  @ApiProperty({ example: "Physical & mental comfort; 'The Hug'" })
  @Expose()
  focus: string;

  @ApiProperty({ example: ['Chunky knits', 'Plush cushions', 'Rugs'] })
  @Expose()
  keyElements: string[];

  @ApiProperty({ type: ThemeDesignSpecsDto })
  @Expose()
  @Type(() => ThemeDesignSpecsDto)
  designSpecs: ThemeDesignSpecsDto;
}
