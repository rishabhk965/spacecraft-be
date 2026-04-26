import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiPipelineService } from './ai-pipeline.service';

@ApiTags('AI Pipeline')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces/:id/process')
export class AiPipelineController {
  constructor(private readonly aiPipelineService: AiPipelineService) {}

  @Post()
  async process(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Processing completed', await this.aiPipelineService.processSpace(id, user.id));
  }

  @Get(':jobId')
  status(@Param('jobId') jobId: string) {
    return new ApiResponseDto('Processing status fetched', this.aiPipelineService.getJobStatus(jobId));
  }
}
