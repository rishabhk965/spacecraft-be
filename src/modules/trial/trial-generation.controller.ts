import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { GenerateTrialSpaceDto } from './dto/generate-trial-space.dto';
import { TrialGenerationService } from './trial-generation.service';

@ApiTags('Trial')
@Controller('trial')
export class TrialGenerationController {
  constructor(private readonly trialGenerationService: TrialGenerationService) {}

  @Post('generate')
  async generate(@Body() dto: GenerateTrialSpaceDto) {
    return new ApiResponseDto('Trial space generated', await this.trialGenerationService.generate(dto));
  }
}
