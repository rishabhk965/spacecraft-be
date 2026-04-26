import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { GenerateSpaceDto } from './dto/generate-space.dto';
import { SpaceGenerationService } from './space-generation.service';
export declare class SpaceGenerationController {
    private readonly spaceGenerationService;
    constructor(spaceGenerationService: SpaceGenerationService);
    generate(user: AuthUser, id: string, dto: GenerateSpaceDto): Promise<ApiResponseDto<{
        vision: Awaited<ReturnType<import("../space-vision/space-vision.service").SpaceVisionService["analyzeImages"]>>;
        sceneVersion: import("../../database/entities/scene-version.entity").SceneVersionEntity;
    }>>;
}
