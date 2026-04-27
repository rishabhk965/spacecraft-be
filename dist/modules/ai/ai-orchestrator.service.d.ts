import { SpatialBeautifyResult, SpatialDesignVerdict, SpatialItemShape, SpatialLayoutInput, SpatialRecommendation } from './spatial-engine.types';
import { LlmProviderService } from './llm-provider.service';
export declare class AiOrchestratorService {
    private readonly llmProviderService;
    constructor(llmProviderService: LlmProviderService);
    getItemShape(itemName: string): Promise<SpatialItemShape>;
    beautifySpace(input: SpatialLayoutInput): Promise<SpatialBeautifyResult>;
    generateRecommendations(input: SpatialLayoutInput): Promise<SpatialRecommendation[]>;
    getDesignVerdict(input: SpatialLayoutInput): Promise<SpatialDesignVerdict>;
}
