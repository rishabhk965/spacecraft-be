import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { ThemeEngineService } from '../themes/theme-engine.service';
import { ApplyThemeDto } from './dto/apply-theme.dto';
import { CreateSceneVersionDto } from './dto/create-scene-version.dto';
import { UpdateSceneObjectDto } from './dto/update-scene-object.dto';

@Injectable()
export class SceneService {
  constructor(
    @InjectRepository(SceneVersionEntity)
    private readonly sceneVersionsRepository: Repository<SceneVersionEntity>,
    private readonly spacesService: SpacesService,
    private readonly themeEngineService: ThemeEngineService,
    private readonly spaceCompositionService: SpaceCompositionService,
  ) {}

  async latest(spaceId: string, userId: string): Promise<SceneVersionEntity> {
    await this.spacesService.findOwned(spaceId, userId);
    const sceneVersion = await this.sceneVersionsRepository.findOne({
      where: { spaceId },
      order: { versionNumber: 'DESC' },
    });
    if (!sceneVersion) {
      throw new NotFoundException('Scene has not been generated yet');
    }
    return sceneVersion;
  }

  async createVersion(
    spaceId: string,
    userId: string,
    dto: CreateSceneVersionDto,
  ): Promise<SceneVersionEntity> {
    await this.spacesService.findOwned(spaceId, userId);
    const versionNumber = await this.nextVersionNumber(spaceId);
    return this.sceneVersionsRepository.save(
      this.sceneVersionsRepository.create({
        spaceId,
        versionNumber,
        source: dto.source,
        sceneJson: dto.sceneJson,
        confidenceScore: dto.confidenceScore ?? 0,
      }),
    );
  }

  async updateObject(
    spaceId: string,
    userId: string,
    objectId: string,
    dto: UpdateSceneObjectDto,
  ): Promise<SceneVersionEntity> {
    const latest = await this.latest(spaceId, userId);
    const sceneJson = {
      ...latest.sceneJson,
      objects: latest.sceneJson.objects.map((object) =>
        object.id === objectId
          ? {
              ...object,
              position: dto.position ?? object.position,
              rotation: dto.rotation ?? object.rotation,
              scale: dto.scale ?? object.scale,
              material: dto.material ?? object.material,
            }
          : object,
      ),
    };
    return this.createVersion(spaceId, userId, {
      source: 'user-edit',
      sceneJson,
      confidenceScore: latest.confidenceScore,
    });
  }

  async applyTheme(spaceId: string, userId: string, dto: ApplyThemeDto): Promise<SceneVersionEntity> {
    const latest = await this.latest(spaceId, userId);
    const space = await this.spacesService.updateTheme(spaceId, userId, dto.themeId);
    const theme = await this.themeEngineService.getThemeById(space.themeId);
    const sceneJson = this.themeEngineService.applyTheme(
      this.spaceCompositionService.composeSpaceItems(space.items ?? [], theme.key),
      theme,
    );
    return this.createVersion(spaceId, userId, {
      source: 'theme',
      sceneJson,
      confidenceScore: latest.confidenceScore,
    });
  }

  private async nextVersionNumber(spaceId: string): Promise<number> {
    const latest = await this.sceneVersionsRepository.findOne({
      where: { spaceId },
      order: { versionNumber: 'DESC' },
    });
    return (latest?.versionNumber ?? 0) + 1;
  }
}
