import { Injectable } from '@nestjs/common';
import { SceneJsonInterface, SceneObjectCategory } from '../../common/interfaces/scene.interface';
import { ItemEntity } from '../../database/entities/item.entity';

@Injectable()
export class SpaceCompositionService {
  compose(items: ItemEntity[]): SceneJsonInterface {
    return {
      room: {
        width: 6,
        depth: 5,
        height: 2.8,
        layoutConfidence: items.length > 0 ? 0.8 : 0.4,
        wallColor: '#F8FAFC',
        floorMaterial: '#CBD5E1',
      },
      objects: items.map((item) => ({
        id: item.id,
        category: this.toSceneCategory(item.type),
        label: item.name ?? item.type,
        position: {
          x: item.position.x,
          y: item.position.y,
          z: item.position.z,
        },
        rotation: {
          x: item.rotation.x,
          y: item.rotation.y,
          z: item.rotation.z,
        },
        scale: {
          x: item.dimensions.width,
          y: item.dimensions.height,
          z: item.dimensions.depth,
        },
        material: {
          color: item.meta.material?.color ?? '#94A3B8',
          finish: item.meta.material?.finish ?? 'matte',
        },
        confidence: item.meta.llm?.confidence ?? 0.85,
        source: item.meta.llm ? 'vision' : 'user',
      })),
      constraints: [
        {
          type: 'walkway',
          objectIds: items.map((item) => item.id),
          description: 'Keep a clear walking path through the primary layout zone',
        },
        {
          type: 'no-overlap',
          objectIds: items.map((item) => item.id),
          description: 'Renderable item bounding boxes should not overlap',
        },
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

  private toSceneCategory(type: string): SceneObjectCategory {
    if (type.includes('sofa')) return 'sofa';
    if (type.includes('bed')) return 'bed';
    if (type.includes('desk')) return 'desk';
    if (type.includes('chair')) return 'chair';
    if (type.includes('table') || type.includes('counter')) return 'table';
    if (type.includes('plant')) return 'plant';
    if (type.includes('lamp') || type.includes('light')) return 'lamp';
    if (type.includes('rug') || type.includes('floor-zone')) return 'rug';
    if (type.includes('shelf') || type.includes('cabinet')) return 'shelf';
    if (type.includes('decor') || type.includes('painting') || type.includes('mirror')) return 'decor';
    return 'unknown';
  }
}
