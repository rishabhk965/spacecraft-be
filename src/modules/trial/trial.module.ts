import { Module } from '@nestjs/common';
import { ItemsModule } from '../items/items.module';
import { ThemesModule } from '../themes/themes.module';
import { TrialGenerationController } from './trial-generation.controller';
import { TrialGenerationService } from './trial-generation.service';

@Module({
  imports: [ItemsModule, ThemesModule],
  controllers: [TrialGenerationController],
  providers: [TrialGenerationService],
})
export class TrialModule {}
