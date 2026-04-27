import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { GenerateTrialSpaceDto } from './dto/generate-trial-space.dto';
import { TrialGenerationService } from './trial-generation.service';
export declare class TrialGenerationController {
    private readonly trialGenerationService;
    constructor(trialGenerationService: TrialGenerationService);
    generate(dto: GenerateTrialSpaceDto): Promise<ApiResponseDto<{
        sceneJson: import("../../common/interfaces/scene.interface").SceneJsonInterface;
        recommendations: import("./trial-generation.service").TrialRecommendation[];
    }>>;
}
