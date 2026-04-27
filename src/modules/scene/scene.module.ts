import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { AuthModule } from '../auth/auth.module';
import { ItemsModule } from '../items/items.module';
import { SpacesModule } from '../spaces/spaces.module';
import { ThemesModule } from '../themes/themes.module';
import { SceneController } from './scene.controller';
import { SceneService } from './scene.service';

@Module({
  imports: [TypeOrmModule.forFeature([SceneVersionEntity]), AuthModule, ItemsModule, SpacesModule, ThemesModule],
  controllers: [SceneController],
  providers: [SceneService],
  exports: [SceneService, TypeOrmModule],
})
export class SceneModule {}
