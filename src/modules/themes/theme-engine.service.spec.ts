import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { ThemeEngineService } from './theme-engine.service';

describe('ThemeEngineService', () => {
  const baseScene: SceneJsonInterface = {
    room: {
      width: 5,
      depth: 4,
      height: 2.8,
      layoutConfidence: 0.8,
      wallColor: '#FFFFFF',
      floorMaterial: '#CCCCCC',
    },
    objects: [
      {
        id: 'sofa-1',
        category: 'sofa',
        label: 'Sofa',
        position: { x: 0, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 1, y: 1, z: 1 },
        material: { color: '#CCCCCC', finish: 'fabric' },
        confidence: 0.9,
        source: 'vision',
      },
    ],
    constraints: [],
    theme: { activeThemeKey: null, appliedAt: null },
    recommendationContext: { acceptedIds: [], rejectedIds: [] },
  };

  it('applies theme colors and metadata without mutating the source scene', () => {
    const service = new ThemeEngineService();

    const result = service.applyTheme(baseScene, 'modern');

    expect(result.room.wallColor).toBe('#F8FAFC');
    expect(result.objects[0].material.color).toBe('#0F172A');
    expect(result.theme.activeThemeKey).toBe('modern');
    expect(baseScene.theme.activeThemeKey).toBeNull();
  });
});
