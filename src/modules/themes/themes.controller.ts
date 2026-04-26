import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { ThemeEngineService } from './theme-engine.service';

@ApiTags('Themes')
@Controller('themes')
export class ThemesController {
  constructor(private readonly themeEngineService: ThemeEngineService) {}

  @Get()
  list() {
    return new ApiResponseDto('Themes fetched', this.themeEngineService.listThemes());
  }

  @Get(':key')
  get(@Param('key') key: string) {
    return new ApiResponseDto('Theme fetched', this.themeEngineService.getTheme(key));
  }
}
