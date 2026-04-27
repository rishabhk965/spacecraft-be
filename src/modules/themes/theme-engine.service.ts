import { Injectable } from '@nestjs/common';
import { SceneJsonInterface, SceneObjectInterface } from '../../common/interfaces/scene.interface';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { ThemesService } from './themes.service';

@Injectable()
export class ThemeEngineService {
  constructor(private readonly themesService: ThemesService) {}

  async getThemeById(themeId: string): Promise<ThemeEntity> {
    return this.themesService.findById(themeId);
  }

  async getThemeByKey(themeKey: string): Promise<ThemeEntity> {
    return this.themesService.findByKey(themeKey);
  }

  applyTheme(scene: SceneJsonInterface, theme: ThemeEntity): SceneJsonInterface {
    const themedObjects = scene.objects.map((object, index) =>
      this.applyObjectStyle(object, theme, index, scene.objects.length),
    );
    const [wallColor, floorMaterial] = this.getRoomColors(theme);

    return {
      ...scene,
      room: {
        ...scene.room,
        wallColor,
        floorMaterial,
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
    theme: ThemeEntity,
    index: number,
    total: number,
  ): SceneObjectInterface {
    const palette = theme.designSpecs.colorPalette;
    const spacingMultiplier = this.getSpacingMultiplier(theme);
    const centerOffset = index - (total - 1) / 2;

    return {
      ...object,
      position: {
        ...object.position,
        x: Number((centerOffset * 1.4 * spacingMultiplier).toFixed(2)),
      },
      material: {
        ...object.material,
        color:
          object.category === 'rug'
            ? palette[2] ?? palette[0] ?? '#94A3B8'
            : palette[index % palette.length] ?? '#94A3B8',
        finish: object.category === 'lamp' ? 'metal' : object.material.finish,
      },
    };
  }

  private getRoomColors(theme: ThemeEntity): [string, string] {
    const palette = theme.designSpecs.colorPalette;
    return [palette[2] ?? palette[0] ?? '#F8FAFC', palette[1] ?? palette[0] ?? '#CBD5E1'];
  }

  private getSpacingMultiplier(theme: ThemeEntity): number {
    const focus = theme.focus.toLowerCase();
    if (focus.includes('clarity') || focus.includes('minimal')) return 1.25;
    if (focus.includes('intimate') || focus.includes('cozy')) return 0.9;
    return 1;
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
