import { Repository } from 'typeorm';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
import { ApplyThemeDto } from './dto/apply-theme.dto';
import { CreateSceneVersionDto } from './dto/create-scene-version.dto';
import { UpdateSceneObjectDto } from './dto/update-scene-object.dto';
export declare class SceneService {
    private readonly sceneVersionsRepository;
    private readonly spacesService;
    private readonly themeEngineService;
    private readonly spaceCompositionService;
    constructor(sceneVersionsRepository: Repository<SceneVersionEntity>, spacesService: SpacesService, themeEngineService: ThemeEngineService, spaceCompositionService: SpaceCompositionService);
    latest(spaceId: string, userId: string): Promise<SceneVersionEntity>;
    createVersion(spaceId: string, userId: string, dto: CreateSceneVersionDto): Promise<SceneVersionEntity>;
    updateObject(spaceId: string, userId: string, objectId: string, dto: UpdateSceneObjectDto): Promise<SceneVersionEntity>;
    applyTheme(spaceId: string, userId: string, dto: ApplyThemeDto): Promise<SceneVersionEntity>;
    private nextVersionNumber;
}
