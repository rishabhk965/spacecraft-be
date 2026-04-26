import { BadRequestException, Injectable } from '@nestjs/common';
import { SceneJsonInterface, SceneObjectInterface } from '../../common/interfaces/scene.interface';
import { ThemeDefinitionInterface } from '../../common/interfaces/theme.interface';
import { THEME_DEFINITIONS } from './theme-definitions';

@Injectable()
export class ThemeEngineService {
  listThemes(): ThemeDefinitionInterface[] {
    return THEME_DEFINITIONS;
  }

  getTheme(key: string): ThemeDefinitionInterface {
    const theme = THEME_DEFINITIONS.find((candidate) => candidate.key === key);
    if (!theme) {
      throw new BadRequestException(`Unknown theme '${key}'`);
    }
    return theme;
  }

  applyTheme(scene: SceneJsonInterface, themeKey: string): SceneJsonInterface {
    const theme = this.getTheme(themeKey);
    const themedObjects = scene.objects.map((object, index) =>
      this.applyObjectStyle(object, theme, index, scene.objects.length),
    );

    return {
      ...scene,
      room: {
        ...scene.room,
        wallColor: theme.palette.wall,
        floorMaterial: theme.palette.floor,
      },
      objects: this.preventObviousOverlaps(themedObjects),
      theme: {
        activeThemeKey: theme.key,
        appliedAt: new Date().toISOString(),
      },
    };
  }

  private applyObjectStyle(
    object: SceneObjectInterface,
    theme: ThemeDefinitionInterface,
    index: number,
    total: number,
  ): SceneObjectInterface {
    const spacingMultiplier = theme.layoutRules.spacing === 'airy' ? 1.25 : theme.layoutRules.spacing === 'compact' ? 0.85 : 1;
    const centerOffset = index - (total - 1) / 2;

    return {
      ...object,
      position: {
        ...object.position,
        x: Number((centerOffset * 1.4 * spacingMultiplier).toFixed(2)),
      },
      material: {
        ...object.material,
        color: object.category === 'rug' ? theme.palette.accent : theme.palette.primary,
        finish: object.category === 'lamp' ? 'metal' : object.material.finish,
      },
    };
  }

  private preventObviousOverlaps(objects: SceneObjectInterface[]): SceneObjectInterface[] {
    const occupied = new Set<string>();
    return objects.map((object) => {
      const key = `${Math.round(object.position.x)}:${Math.round(object.position.z)}`;
      if (!occupied.has(key)) {
        occupied.add(key);
        return object;
      }
      return {
        ...object,
        position: {
          ...object.position,
          z: object.position.z + 1,
        },
      };
    });
  }
}
