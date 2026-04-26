import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { AuthModule } from '../auth/auth.module';
import { ItemsModule } from '../items/items.module';
import { SpacesModule } from '../spaces/spaces.module';
import { AiPipelineController } from './ai-pipeline.controller';
import { AiPipelineService, VISION_MODEL_PORT } from './ai-pipeline.service';
import { MockVisionModelService } from './mock-vision-model.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([SpaceAssetEntity, FurnitureInputEntity, SceneVersionEntity]),
    AuthModule,
    SpacesModule,
    ItemsModule,
  ],
  controllers: [AiPipelineController],
  providers: [
    AiPipelineService,
    MockVisionModelService,
    { provide: VISION_MODEL_PORT, useExisting: MockVisionModelService },
  ],
  exports: [AiPipelineService],
})
export class AiPipelineModule {}
