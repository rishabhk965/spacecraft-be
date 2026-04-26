import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { CreateSupportMessageDto } from './dto/create-support-message.dto';
import { SupportService } from './support.service';
export declare class SupportController {
    private readonly supportService;
    constructor(supportService: SupportService);
    listFaqs(): ApiResponseDto<import("./support.service").SupportFaq[]>;
    chat(dto: CreateSupportMessageDto): ApiResponseDto<import("./support.service").SupportChatResponse>;
}
