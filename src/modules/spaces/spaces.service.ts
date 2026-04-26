import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceEntity } from '../../database/entities/space.entity';
import { BillingService } from '../billing/billing.service';
import { CreateFurnitureInputDto } from './dto/create-furniture-input.dto';
import { CreateSpaceDto } from './dto/create-space.dto';

@Injectable()
export class SpacesService {
  constructor(
    @InjectRepository(SpaceEntity)
    private readonly spacesRepository: Repository<SpaceEntity>,
    @InjectRepository(FurnitureInputEntity)
    private readonly furnitureInputsRepository: Repository<FurnitureInputEntity>,
    private readonly billingService: BillingService,
  ) {}

  async create(userId: string, dto: CreateSpaceDto): Promise<SpaceEntity> {
    const existingCount = await this.spacesRepository.count({ where: { userId } });
    await this.billingService.assertCanCreateSpace(userId, existingCount);

    return this.spacesRepository.save(
      this.spacesRepository.create({
        userId,
        name: dto.name,
        description: dto.description ?? null,
      }),
    );
  }

  async list(userId: string): Promise<SpaceEntity[]> {
    return this.spacesRepository.find({
      where: { userId },
      order: { updatedAt: 'DESC' },
    });
  }

  async findOwned(spaceId: string, userId: string): Promise<SpaceEntity> {
    const space = await this.spacesRepository.findOne({ where: { id: spaceId, userId } });
    if (!space) {
      throw new NotFoundException('Space not found');
    }
    return space;
  }

  async updateTheme(spaceId: string, userId: string, themeKey: string): Promise<SpaceEntity> {
    const space = await this.findOwned(spaceId, userId);
    space.activeThemeKey = themeKey;
    return this.spacesRepository.save(space);
  }

  async addFurnitureInput(
    spaceId: string,
    userId: string,
    dto: CreateFurnitureInputDto,
  ): Promise<FurnitureInputEntity> {
    await this.findOwned(spaceId, userId);
    return this.furnitureInputsRepository.save(
      this.furnitureInputsRepository.create({
        spaceId,
        label: dto.label,
        tags: dto.tags ?? [],
        source: 'user',
      }),
    );
  }

  async listFurnitureInputs(spaceId: string, userId: string): Promise<FurnitureInputEntity[]> {
    await this.findOwned(spaceId, userId);
    return this.furnitureInputsRepository.find({ where: { spaceId }, order: { createdAt: 'ASC' } });
  }
}
