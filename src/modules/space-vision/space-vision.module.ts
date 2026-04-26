import { Module } from '@nestjs/common';
import { ItemsModule } from '../items/items.module';
import { SpaceVisionService } from './space-vision.service';

@Module({
  imports: [ItemsModule],
  providers: [SpaceVisionService],
  exports: [SpaceVisionService],
})
export class SpaceVisionModule {}
