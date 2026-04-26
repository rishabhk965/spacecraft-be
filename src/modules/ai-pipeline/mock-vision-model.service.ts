import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { SceneJsonInterface, SceneObjectCategory } from '../../common/interfaces/scene.interface';
import { FurnitureInputEntity } from '../../database/entities/furniture-input.entity';
import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { VisionModelPort } from './vision-model.port';

@Injectable()
export class MockVisionModelService implements VisionModelPort {
  async analyze(inputs: {
    assets: SpaceAssetEntity[];
    furnitureInputs: FurnitureInputEntity[];
  }): Promise<SceneJsonInterface> {
    const detectedObjects = inputs.furnitureInputs.length
      ? inputs.furnitureInputs.map((input, index) => this.objectFromFurniture(input, index))
      : ['sofa', 'table', 'lamp'].map((category, index) =>
          this.objectFromLabel(category as SceneObjectCategory, category, index),
        );

    return {
      room: {
        width: 5,
        depth: 4,
        height: 2.8,
        layoutConfidence: inputs.assets.length > 0 ? 0.72 : 0.45,
        wallColor: '#F8FAFC',
        floorMaterial: '#CBD5E1',
      },
      objects: detectedObjects,
      constraints: [
        { type: 'walkway', description: 'Keep a 0.8m walking path through the room center' },
        { type: 'no-overlap', description: 'Furniture bounding boxes should not overlap' },
      ],
      theme: {
        activeThemeKey: null,
        appliedAt: null,
      },
      recommendationContext: {
        acceptedIds: [],
        rejectedIds: [],
      },
    };
  }

  private objectFromFurniture(input: FurnitureInputEntity, index: number) {
    const category = (input.tags[0] ?? 'unknown') as SceneObjectCategory;
    return this.objectFromLabel(category, input.label, index);
  }

  private objectFromLabel(category: SceneObjectCategory, label: string, index: number) {
    return {
      id: uuidv4(),
      category,
      label,
      position: { x: index - 1, y: 0, z: index % 2 },
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 },
      material: { color: '#94A3B8', finish: 'matte' as const },
      confidence: category === 'unknown' ? 0.45 : 0.75,
      source: 'user' as const,
    };
  }
}
