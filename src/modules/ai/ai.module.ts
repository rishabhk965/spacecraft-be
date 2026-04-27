import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AiOrchestratorService } from './ai-orchestrator.service';
import { LlmProviderService } from './llm-provider.service';

@Module({
  imports: [ConfigModule],
  providers: [AiOrchestratorService, LlmProviderService],
  exports: [AiOrchestratorService],
})
export class AiModule {}
