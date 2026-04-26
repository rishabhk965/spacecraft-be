import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { RecommendationsService } from './recommendations.service';
export declare class RecommendationsController {
    private readonly recommendationsService;
    constructor(recommendationsService: RecommendationsService);
    list(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/recommendation.entity").RecommendationEntity[]>>;
    accept(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/recommendation.entity").RecommendationEntity>>;
    reject(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/recommendation.entity").RecommendationEntity>>;
}
