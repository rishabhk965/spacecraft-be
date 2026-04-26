import { Repository } from 'typeorm';
import { RecommendationEntity } from '../../database/entities/recommendation.entity';
import { SceneService } from '../scene/scene.service';
import { SpacesService } from '../spaces/spaces.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
export declare class RecommendationsService {
    private readonly recommendationsRepository;
    private readonly spacesService;
    private readonly sceneService;
    private readonly themeEngineService;
    constructor(recommendationsRepository: Repository<RecommendationEntity>, spacesService: SpacesService, sceneService: SceneService, themeEngineService: ThemeEngineService);
    list(spaceId: string, userId: string): Promise<RecommendationEntity[]>;
    accept(id: string, userId: string): Promise<RecommendationEntity>;
    reject(id: string, userId: string): Promise<RecommendationEntity>;
    private generate;
    private findOwnedRecommendation;
}
