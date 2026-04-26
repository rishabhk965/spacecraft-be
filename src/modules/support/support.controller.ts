import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { CreateSupportMessageDto } from './dto/create-support-message.dto';
import { SupportService } from './support.service';

@ApiTags('Support')
@Controller('support')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Get('faqs')
  listFaqs() {
    return new ApiResponseDto('Support FAQs fetched', this.supportService.listFaqs());
  }

  @Post('chat')
  chat(@Body() dto: CreateSupportMessageDto) {
    return new ApiResponseDto('Support response generated', this.supportService.respondToMessage(dto));
  }
}
