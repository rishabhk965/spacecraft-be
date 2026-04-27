import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
import { GenerateTrialSpaceDto } from './dto/generate-trial-space.dto';
export interface TrialRecommendation {
    id: string;
    instruction: string;
    reasoning: string;
    impact: 'low' | 'medium' | 'high';
    status: 'pending';
}
export declare class TrialGenerationService {
    private readonly itemLLMService;
    private readonly spaceCompositionService;
    private readonly themeEngineService;
    constructor(itemLLMService: ItemLLMService, spaceCompositionService: SpaceCompositionService, themeEngineService: ThemeEngineService);
    generate(dto: GenerateTrialSpaceDto): Promise<{
        sceneJson: SceneJsonInterface;
        recommendations: TrialRecommendation[];
    }>;
    private buildRecommendations;
}
