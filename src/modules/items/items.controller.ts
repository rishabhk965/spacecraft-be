import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateDefaultItemsDto } from './dto/create-default-items.dto';
import { CreateItemDto } from './dto/create-item.dto';
import { GenerateLayoutDto } from './dto/generate-layout.dto';
import { ItemsService } from './items.service';

@ApiTags('Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Post('items')
  async create(@CurrentUser() user: AuthUser, @Body() dto: CreateItemDto) {
    return new ApiResponseDto('Item created', await this.itemsService.create(user.id, dto));
  }

  @Get('spaces/:id/items')
  async listBySpace(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Items fetched', await this.itemsService.listBySpace(id, user.id));
  }

  @Post('spaces/:id/items/defaults')
  async createDefaults(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: CreateDefaultItemsDto,
  ) {
    return new ApiResponseDto(
      'Default items created',
      await this.itemsService.createDefaultItems(id, user.id, dto.spaceType),
    );
  }

  @Post('spaces/:id/generate-layout')
  async generateLayout(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: GenerateLayoutDto,
  ) {
    return new ApiResponseDto('Layout items generated', await this.itemsService.generateLayout(id, user.id, dto));
  }

  @Post('spaces/:id/compose-scene')
  async composeScene(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return new ApiResponseDto('Scene composed from items', await this.itemsService.composeScene(id, user.id));
  }
}
