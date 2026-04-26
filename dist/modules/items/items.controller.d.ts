import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { CreateDefaultItemsDto } from './dto/create-default-items.dto';
import { CreateItemDto } from './dto/create-item.dto';
import { GenerateLayoutDto } from './dto/generate-layout.dto';
import { ItemsService } from './items.service';
export declare class ItemsController {
    private readonly itemsService;
    constructor(itemsService: ItemsService);
    create(user: AuthUser, dto: CreateItemDto): Promise<ApiResponseDto<import("./dto/item-response.dto").ItemResponseDto>>;
    listBySpace(user: AuthUser, id: string): Promise<ApiResponseDto<import("./dto/item-response.dto").ItemResponseDto[]>>;
    createDefaults(user: AuthUser, id: string, dto: CreateDefaultItemsDto): Promise<ApiResponseDto<import("./dto/item-response.dto").ItemResponseDto[]>>;
    generateLayout(user: AuthUser, id: string, dto: GenerateLayoutDto): Promise<ApiResponseDto<import("./dto/item-response.dto").ItemResponseDto[]>>;
    composeScene(user: AuthUser, id: string): Promise<ApiResponseDto<import("../../database/entities/scene-version.entity").SceneVersionEntity>>;
}
