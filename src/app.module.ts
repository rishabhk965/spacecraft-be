import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModule } from './modules/ai/ai.module';
import { AiPipelineModule } from './modules/ai-pipeline/ai-pipeline.module';
import { AssetsModule } from './modules/assets/assets.module';
import { AuthModule } from './modules/auth/auth.module';
import { BillingModule } from './modules/billing/billing.module';
import { ImageUploadModule } from './modules/image-upload/image-upload.module';
import { ItemsModule } from './modules/items/items.module';
import { NavigationModule } from './modules/navigation/navigation.module';
import { ProfileModule } from './modules/profile/profile.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { SceneModule } from './modules/scene/scene.module';
import { SpacesModule } from './modules/spaces/spaces.module';
import { SpaceGenerationModule } from './modules/space-generation/space-generation.module';
import { SpaceVisionModule } from './modules/space-vision/space-vision.module';
import { SupportModule } from './modules/support/support.module';
import { ThemesModule } from './modules/themes/themes.module';
import { TrialModule } from './modules/trial/trial.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url:
          config.get<string>('DATABASE_URL') ??
          'postgres://spacecraft:spacecraft@localhost:5432/spacecraft_ai',
        autoLoadEntities: true,
        synchronize: config.get<string>('NODE_ENV') !== 'production',
      }),
    }),
    UsersModule,
    AuthModule,
    ProfileModule,
    NavigationModule,
    SupportModule,
    TrialModule,
    BillingModule,
    SpacesModule,
    ItemsModule,
    ImageUploadModule,
    SpaceVisionModule,
    SpaceGenerationModule,
    AssetsModule,
    ThemesModule,
    SceneModule,
    AiModule,
    AiPipelineModule,
    RecommendationsModule,
  ],
})
export class AppModule {}
