import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AssetsService } from './assets.service';
import { CompleteAssetUploadDto } from './dto/complete-asset-upload.dto';

@ApiTags('Assets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces/:id/assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post('upload-url')
  async createUploadUrl(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Query('fileName') fileName = 'room-image.jpg',
  ) {
    return new ApiResponseDto(
      'Upload URL created',
      await this.assetsService.createUploadUrl(id, user.id, fileName),
    );
  }

  @Post('complete')
  async complete(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: CompleteAssetUploadDto,
  ) {
    return new ApiResponseDto('Asset saved', await this.assetsService.completeUpload(id, user.id, dto));
  }

  @Get()
  async list(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Assets fetched', await this.assetsService.list(id, user.id));
  }
}
