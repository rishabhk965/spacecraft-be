import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateFurnitureInputDto } from './dto/create-furniture-input.dto';
import { CreateSpaceDto } from './dto/create-space.dto';
import { GenerateAiDesignDto } from './dto/generate-ai-design.dto';
import { UpdateSpaceItemsDto } from './dto/update-space-items.dto';
import { SpacesService } from './spaces.service';

@ApiTags('Spaces')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('spaces')
export class SpacesController {
  constructor(private readonly spacesService: SpacesService) {}

  @Post()
  async create(@CurrentUser() user: AuthUser, @Body() dto: CreateSpaceDto) {
    return new ApiResponseDto('Space created', await this.spacesService.create(user.id, dto));
  }

  @Get()
  async list(@CurrentUser() user: AuthUser) {
    return new ApiResponseDto('Spaces fetched', await this.spacesService.list(user.id));
  }

  @Get(':id')
  async get(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Space fetched', await this.spacesService.findOwned(id, user.id));
  }

  @Patch(':id/items')
  async updateItems(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateSpaceItemsDto,
  ) {
    return new ApiResponseDto('Space items updated', await this.spacesService.updateItems(id, user.id, dto));
  }

  @Post(':id/ai-design')
  async generateAiDesign(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: GenerateAiDesignDto,
  ) {
    return new ApiResponseDto('AI design insight generated', await this.spacesService.generateAiDesign(id, user.id, dto));
  }

  @Post(':id/furniture-inputs')
  async addFurniture(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: CreateFurnitureInputDto,
  ) {
    return new ApiResponseDto(
      'Furniture input saved',
      await this.spacesService.addFurnitureInput(id, user.id, dto),
    );
  }

  @Get(':id/furniture-inputs')
  async listFurniture(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto(
      'Furniture inputs fetched',
      await this.spacesService.listFurnitureInputs(id, user.id),
    );
  }
}
