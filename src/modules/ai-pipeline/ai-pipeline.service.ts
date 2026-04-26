import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SceneVersionEntity } from '../../database/entities/scene-version.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { ItemsService } from '../items/items.service';
import { SpaceCompositionService } from '../items/space-composition.service';
import { SpacesService } from '../spaces/spaces.service';
import { VisionModelPort } from './vision-model.port';

export const VISION_MODEL_PORT = 'VISION_MODEL_PORT';

@Injectable()
export class AiPipelineService {
  constructor(
    @InjectRepository(SpaceAssetEntity)
    private readonly assetsRepository: Repository<SpaceAssetEntity>,
    @InjectRepository(FurnitureInputEntity)
    private readonly furnitureInputsRepository: Repository<FurnitureInputEntity>,
    @InjectRepository(SceneVersionEntity)
    private readonly sceneVersionsRepository: Repository<SceneVersionEntity>,
    @Inject(VISION_MODEL_PORT)
    private readonly visionModel: VisionModelPort,
    private readonly spacesService: SpacesService,
    private readonly itemsService: ItemsService,
    private readonly spaceCompositionService: SpaceCompositionService,
  ) {}

  async processSpace(spaceId: string, userId: string): Promise<{ jobId: string; sceneVersion: SceneVersionEntity }> {
    await this.spacesService.findOwned(spaceId, userId);
    const [assets, furnitureInputs, items] = await Promise.all([
      this.assetsRepository.find({ where: { spaceId } }),
      this.furnitureInputsRepository.find({ where: { spaceId } }),
      this.itemsService.findEntitiesBySpace(spaceId, userId),
    ]);

    const sceneJson =
      items.length > 0
        ? this.spaceCompositionService.compose(items)
        : await this.visionModel.analyze({ assets, furnitureInputs });
    const latest = await this.sceneVersionsRepository.findOne({
      where: { spaceId },
      order: { versionNumber: 'DESC' },
    });
    const sceneVersion = await this.sceneVersionsRepository.save(
      this.sceneVersionsRepository.create({
        spaceId,
        versionNumber: (latest?.versionNumber ?? 0) + 1,
        source: 'ai',
        sceneJson,
        confidenceScore: sceneJson.room.layoutConfidence,
      }),
    );

    return {
      jobId: `process-${sceneVersion.id}`,
      sceneVersion,
    };
  }

  getJobStatus(jobId: string): { jobId: string; status: 'completed' } {
    return { jobId, status: 'completed' };
  }
}
