import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiPipelineModule } from './modules/ai-pipeline/ai-pipeline.module';
import { AssetsModule } from './modules/assets/assets.module';
import { AuthModule } from './modules/auth/auth.module';
import { BillingModule } from './modules/billing/billing.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { SceneModule } from './modules/scene/scene.module';
import { SpacesModule } from './modules/spaces/spaces.module';
import { ThemesModule } from './modules/themes/themes.module';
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
    BillingModule,
    SpacesModule,
    AssetsModule,
    ThemesModule,
    SceneModule,
    AiPipelineModule,
    RecommendationsModule,
  ],
})
export class AppModule {}
