import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsOptional } from 'class-validator';
import { SceneMaterialInterface, Vector3Interface } from '../../../common/interfaces/scene.interface';

export class UpdateSceneObjectDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  position?: Vector3Interface;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  rotation?: Vector3Interface;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  scale?: Vector3Interface;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  material?: SceneMaterialInterface;
}
