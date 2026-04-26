import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NavigationService } from './navigation.service';

@ApiTags('Navigation')
@Controller('navigation')
export class NavigationController {
  constructor(private readonly navigationService: NavigationService) {}

  @Get('user-menu')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  getUserMenu() {
    return new ApiResponseDto('User menu fetched', this.navigationService.getUserMenu());
  }
}
