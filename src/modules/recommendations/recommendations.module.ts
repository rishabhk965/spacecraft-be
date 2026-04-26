import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecommendationEntity } from '../../database/entities/recommendation.entity';
import { AuthModule } from '../auth/auth.module';
import { SceneModule } from '../scene/scene.module';
import { SpacesModule } from '../spaces/spaces.module';
import { ThemesModule } from '../themes/themes.module';
import { RecommendationsController } from './recommendations.controller';
import { RecommendationsService } from './recommendations.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([RecommendationEntity]),
    AuthModule,
    SpacesModule,
    SceneModule,
    ThemesModule,
  ],
  controllers: [RecommendationsController],
  providers: [RecommendationsService],
  exports: [RecommendationsService],
})
export class RecommendationsModule {}
