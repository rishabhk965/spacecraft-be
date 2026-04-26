import { CreateSupportMessageDto } from './dto/create-support-message.dto';
export interface SupportFaq {
    id: string;
    question: string;
    answer: string;
}
export interface SupportChatResponse {
    id: string;
    author: 'SpaceCraft Support Bot';
    message: string;
    createdAt: string;
    suggestedActions: string[];
}
export declare class SupportService {
    listFaqs(): SupportFaq[];
    respondToMessage(dto: CreateSupportMessageDto): SupportChatResponse;
    private resolveResponse;
}
