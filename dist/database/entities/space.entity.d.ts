import { FurnitureInputEntity } from './furniture-input.entity';
import { ItemEntity } from './item.entity';
import { RecommendationEntity } from './recommendation.entity';
import { SceneVersionEntity } from './scene-version.entity';
import { SpaceAssetEntity } from './space-asset.entity';
import { UserEntity } from './user.entity';
export declare class SpaceEntity {
    id: string;
    user: UserEntity;
    userId: string;
    name: string;
    description: string | null;
    activeThemeKey: string | null;
    assets: SpaceAssetEntity[];
    furnitureInputs: FurnitureInputEntity[];
    items: ItemEntity[];
    sceneVersions: SceneVersionEntity[];
    recommendations: RecommendationEntity[];
    createdAt: Date;
    updatedAt: Date;
}
