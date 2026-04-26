import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CreateFurnitureInputDto } from './dto/create-furniture-input.dto';
import { CreateSpaceDto } from './dto/create-space.dto';
import { SpacesService } from './spaces.service';
export declare class SpacesController {
    private readonly spacesService;
    constructor(spacesService: SpacesService);
    create(user: AuthUser, dto: CreateSpaceDto): Promise<ApiResponseDto<import("../../database/entities/space.entity").SpaceEntity>>;
    list(user: AuthUser): Promise<ApiResponseDto<import("../../database/entities/space.entity").SpaceEntity[]>>;
    get(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/space.entity").SpaceEntity>>;
    addFurniture(user: AuthUser, id: string, dto: CreateFurnitureInputDto): Promise<ApiResponseDto<import("../../database/entities/furniture-input.entity").FurnitureInputEntity>>;
    listFurniture(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/furniture-input.entity").FurnitureInputEntity[]>>;
}
