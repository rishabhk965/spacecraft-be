import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RecommendationsService } from './recommendations.service';

@ApiTags('Recommendations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Get('spaces/:id/recommendations')
  async list(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Recommendations fetched', await this.recommendationsService.list(id, user.id));
  }

  @Post('recommendations/:id/accept')
  async accept(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Recommendation accepted', await this.recommendationsService.accept(id, user.id));
  }

  @Post('recommendations/:id/reject')
  async reject(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Recommendation rejected', await this.recommendationsService.reject(id, user.id));
  }
}
