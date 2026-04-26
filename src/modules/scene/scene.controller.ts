import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApplyThemeDto } from './dto/apply-theme.dto';
import { CreateSceneVersionDto } from './dto/create-scene-version.dto';
import { UpdateSceneObjectDto } from './dto/update-scene-object.dto';
import { SceneService } from './scene.service';

@ApiTags('Scene')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces/:id')
export class SceneController {
  constructor(private readonly sceneService: SceneService) {}

  @Get('scene')
  async latest(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Scene fetched', await this.sceneService.latest(id, user.id));
  }

  @Post('scene/versions')
  async createVersion(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: CreateSceneVersionDto,
  ) {
    return new ApiResponseDto('Scene version created', await this.sceneService.createVersion(id, user.id, dto));
  }

  @Patch('scene/objects/:objectId')
  async updateObject(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Param('objectId') objectId: string,
    @Body() dto: UpdateSceneObjectDto,
  ) {
    return new ApiResponseDto(
      'Scene object updated',
      await this.sceneService.updateObject(id, user.id, objectId, dto),
    );
  }

  @Post('apply-theme')
  async applyTheme(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() dto: ApplyThemeDto) {
    return new ApiResponseDto('Theme applied', await this.sceneService.applyTheme(id, user.id, dto));
  }
}
