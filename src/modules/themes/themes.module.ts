import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { ThemesController } from './themes.controller';
import { ThemeEngineService } from './theme-engine.service';
import { ThemesService } from './themes.service';

@Module({
  imports: [TypeOrmModule.forFeature([ThemeEntity])],
  controllers: [ThemesController],
  providers: [ThemeEngineService, ThemesService],
  exports: [ThemeEngineService, ThemesService],
})
export class ThemesModule {}
