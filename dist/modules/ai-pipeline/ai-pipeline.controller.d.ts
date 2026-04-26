import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { AiPipelineService } from './ai-pipeline.service';
export declare class AiPipelineController {
    private readonly aiPipelineService;
    constructor(aiPipelineService: AiPipelineService);
    process(user: AuthUser, id: string): Promise<ApiResponseDto<{
        jobId: string;
        sceneVersion: import("../../database/entities/scene-version.entity").SceneVersionEntity;
    }>>;
    status(jobId: string): ApiResponseDto<{
        jobId: string;
        status: "completed";
    }>;
}
