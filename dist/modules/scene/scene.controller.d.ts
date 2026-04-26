import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { ApplyThemeDto } from './dto/apply-theme.dto';
import { CreateSceneVersionDto } from './dto/create-scene-version.dto';
import { UpdateSceneObjectDto } from './dto/update-scene-object.dto';
import { SceneService } from './scene.service';
export declare class SceneController {
    private readonly sceneService;
    constructor(sceneService: SceneService);
    latest(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/scene-version.entity").SceneVersionEntity>>;
    createVersion(user: AuthUser, id: string, dto: CreateSceneVersionDto): Promise<ApiResponseDto<import("../../database/entities/scene-version.entity").SceneVersionEntity>>;
    updateObject(user: AuthUser, id: string, objectId: string, dto: UpdateSceneObjectDto): Promise<ApiResponseDto<import("../../database/entities/scene-version.entity").SceneVersionEntity>>;
    applyTheme(user: AuthUser, id: string, dto: ApplyThemeDto): Promise<ApiResponseDto<import("../../database/entities/scene-version.entity").SceneVersionEntity>>;
}
