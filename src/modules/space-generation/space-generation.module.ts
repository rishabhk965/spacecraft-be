import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ImageUploadModule } from '../image-upload/image-upload.module';
import { ItemsModule } from '../items/items.module';
import { SpacesModule } from '../spaces/spaces.module';
import { SpaceVisionModule } from '../space-vision/space-vision.module';
import { ThemesModule } from '../themes/themes.module';
import { SpaceGenerationController } from './space-generation.controller';
import { SpaceGenerationService } from './space-generation.service';

@Module({
  imports: [AuthModule, ImageUploadModule, ItemsModule, SpacesModule, SpaceVisionModule, ThemesModule],
  controllers: [SpaceGenerationController],
  providers: [SpaceGenerationService],
  exports: [SpaceGenerationService],
})
export class SpaceGenerationModule {}
