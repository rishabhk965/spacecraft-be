import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
import { AiModule } from '../ai/ai.module';
import { AuthModule } from '../auth/auth.module';
import { BillingModule } from '../billing/billing.module';
import { ThemesModule } from '../themes/themes.module';
import { AiDesignService } from './ai-design.service';
import { SpacesController } from './spaces.controller';
import { SpacesService } from './spaces.service';

@Module({
  imports: [TypeOrmModule.forFeature([SpaceEntity, FurnitureInputEntity]), AiModule, AuthModule, BillingModule, ThemesModule],
  controllers: [SpacesController],
  providers: [SpacesService, AiDesignService],
  exports: [SpacesService, TypeOrmModule],
})
export class SpacesModule {}
