import { ConfigService } from '@nestjs/config';
export declare class LlmProviderService {
    private readonly configService;
    private readonly model;
    constructor(configService: ConfigService);
    generateJson<T>(prompt: string): Promise<T>;
}
