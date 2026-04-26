import { ImpactLevel } from '../../common/interfaces/theme.interface';
import { SceneVersionEntity } from './scene-version.entity';
import { SpaceEntity } from './space.entity';
export type RecommendationStatus = 'pending' | 'accepted' | 'rejected';
export declare class RecommendationEntity {
    id: string;
    space: SpaceEntity;
    spaceId: string;
    sceneVersion: SceneVersionEntity;
    sceneVersionId: string;
    instruction: string;
    reasoning: string;
    impact: ImpactLevel;
    status: RecommendationStatus;
    payload: Record<string, unknown>;
    createdAt: Date;
    updatedAt: Date;
}
