import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNumber, IsObject, IsOptional, Max, Min } from 'class-validator';
import { SceneJsonInterface } from '../../../common/interfaces/scene.interface';

export class CreateSceneVersionDto {
  @ApiProperty({ example: 'user-edit' })
  @IsIn(['ai', 'user-edit', 'theme', 'recommendation'])
  source: 'ai' | 'user-edit' | 'theme' | 'recommendation';

  @ApiProperty()
  @IsObject()
  sceneJson: SceneJsonInterface;

  @ApiPropertyOptional({ example: 0.82 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  confidenceScore?: number;
}
