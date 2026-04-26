import { Repository } from 'typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
import { BillingService } from '../billing/billing.service';
import { CreateFurnitureInputDto } from './dto/create-furniture-input.dto';
import { CreateSpaceDto } from './dto/create-space.dto';
export declare class SpacesService {
    private readonly spacesRepository;
    private readonly furnitureInputsRepository;
    private readonly billingService;
    constructor(spacesRepository: Repository<SpaceEntity>, furnitureInputsRepository: Repository<FurnitureInputEntity>, billingService: BillingService);
    create(userId: string, dto: CreateSpaceDto): Promise<SpaceEntity>;
    list(userId: string): Promise<SpaceEntity[]>;
    findOwned(spaceId: string, userId: string): Promise<SpaceEntity>;
    updateTheme(spaceId: string, userId: string, themeKey: string): Promise<SpaceEntity>;
    addFurnitureInput(spaceId: string, userId: string, dto: CreateFurnitureInputDto): Promise<FurnitureInputEntity>;
    listFurnitureInputs(spaceId: string, userId: string): Promise<FurnitureInputEntity[]>;
}
