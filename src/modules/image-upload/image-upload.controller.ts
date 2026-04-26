import { Controller, Param, Post, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ImageUploadService } from './image-upload.service';
import { UploadedImageFile } from './image-upload.types';

@ApiTags('Space Images')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces/:id/images')
export class ImageUploadController {
  constructor(private readonly imageUploadService: ImageUploadService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        images: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor('images', 6, { limits: { fileSize: 5 * 1024 * 1024 } }))
  async upload(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @UploadedFiles() files: UploadedImageFile[] = [],
  ) {
    return new ApiResponseDto('Images uploaded', await this.imageUploadService.uploadImages(id, user.id, files));
  }
}
