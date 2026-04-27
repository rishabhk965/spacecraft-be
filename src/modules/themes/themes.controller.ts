import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { ThemesService } from './themes.service';

@ApiTags('Themes')
@Controller('themes')
export class ThemesController {
  constructor(private readonly themesService: ThemesService) {}

  @Get()
  async list() {
    const themes = await this.themesService.list();
    return new ApiResponseDto(
      'Themes fetched',
      themes.map((theme) => this.themesService.toResponse(theme)),
    );
  }

  @Get(':key')
  async get(@Param('key') key: string) {
    const theme = await this.themesService.findByKey(key);
    return new ApiResponseDto('Theme fetched', this.themesService.toResponse(theme));
  }
}
