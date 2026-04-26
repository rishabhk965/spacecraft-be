import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GenerateSpaceDto } from './dto/generate-space.dto';
import { SpaceGenerationService } from './space-generation.service';

@ApiTags('Space Generation')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces/:id/generate')
export class SpaceGenerationController {
  constructor(private readonly spaceGenerationService: SpaceGenerationService) {}

  @Post()
  async generate(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() dto: GenerateSpaceDto) {
    return new ApiResponseDto('Space generated', await this.spaceGenerationService.generate(id, user.id, dto));
  }
}
