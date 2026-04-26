import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { RecommendationEntity } from './recommendation.entity';
import { SpaceEntity } from './space.entity';
export declare class SceneVersionEntity {
    id: string;
    space: SpaceEntity;
    spaceId: string;
    versionNumber: number;
    source: 'ai' | 'user-edit' | 'theme' | 'recommendation';
    sceneJson: SceneJsonInterface;
    confidenceScore: number;
    recommendations: RecommendationEntity[];
    createdAt: Date;
}
