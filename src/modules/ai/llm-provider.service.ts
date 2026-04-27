import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GenerativeModel, GoogleGenerativeAI } from '@google/generative-ai';
import { parseStrictJson } from './spatial-engine-validator';
import { SPATIAL_ENGINE_SYSTEM_INSTRUCTION } from './spatial-engine.types';

@Injectable()
export class LlmProviderService {
  private readonly model: GenerativeModel | null;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GOOGLE_GEMINI_API_KEY');
    this.model = apiKey
      ? new GoogleGenerativeAI(apiKey).getGenerativeModel({
          model: this.configService.get<string>('GOOGLE_GEMINI_MODEL') ?? 'gemini-1.5-flash',
          systemInstruction: SPATIAL_ENGINE_SYSTEM_INSTRUCTION,
        })
      : null;
  }

  async generateJson<T>(prompt: string): Promise<T> {
    if (!this.model) {
      throw new ServiceUnavailableException('GOOGLE_GEMINI_API_KEY is not configured');
    }

    const result = await this.model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    });
    return parseStrictJson<T>(result.response.text());
  }
}
