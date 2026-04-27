import { FurnitureInputEntity } from './furniture-input.entity';
import { ItemEntity } from './item.entity';
import { RecommendationEntity } from './recommendation.entity';
import { SceneVersionEntity } from './scene-version.entity';
import { SpaceAssetEntity } from './space-asset.entity';
import { ThemeEntity } from './theme.entity';
import { UserEntity } from './user.entity';
import { SpaceItemInterface } from '../../common/interfaces/space-item.interface';
export declare class SpaceEntity {
    id: string;
    user: UserEntity;
    userId: string;
    name: string;
    description: string | null;
    theme: ThemeEntity;
    themeId: string;
    activeThemeKey: string | null;
    items: SpaceItemInterface[];
    assets: SpaceAssetEntity[];
    furnitureInputs: FurnitureInputEntity[];
    itemEntities: ItemEntity[];
    sceneVersions: SceneVersionEntity[];
    recommendations: RecommendationEntity[];
    createdAt: Date;
    updatedAt: Date;
}
