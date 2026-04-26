import { Module } from '@nestjs/common';
import { ThemesController } from './themes.controller';
import { ThemeEngineService } from './theme-engine.service';

@Module({
  controllers: [ThemesController],
  providers: [ThemeEngineService],
  exports: [ThemeEngineService],
})
export class ThemesModule {}
