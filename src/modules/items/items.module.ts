import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemEntity } from '../../database/entities/item.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { AuthModule } from '../auth/auth.module';
import { SpacesModule } from '../spaces/spaces.module';
import { ItemFactoryService } from './item-factory.service';
import { ItemLLMService } from './item-llm.service';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';
import { SpaceCompositionService } from './space-composition.service';

@Module({
  imports: [TypeOrmModule.forFeature([ItemEntity, SceneVersionEntity]), AuthModule, SpacesModule],
  controllers: [ItemsController],
  providers: [ItemsService, ItemFactoryService, ItemLLMService, SpaceCompositionService],
  exports: [ItemsService, ItemLLMService, SpaceCompositionService, TypeOrmModule],
})
export class ItemsModule {}
