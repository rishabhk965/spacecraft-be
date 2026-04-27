"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const theme_engine_service_1 = require("./theme-engine.service");
describe('ThemeEngineService', () => {
    const baseScene = {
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
    const modernTheme = {
        id: '44444444-4444-4444-8444-444444444444',
        key: 'quiet-luxury',
        name: 'Quiet Luxury',
        focus: 'Sophisticated, understated high-end comfort',
        keyElements: ['Wool-and-silk rugs', 'Polished materials'],
        designSpecs: {
            lighting: 'Designer statement lamps; warm dimming',
            colorPalette: ['#F7E7CE', '#483C32', '#333333'],
            texture: 'Sleek & refined (silk, cashmere)',
        },
    };
    it('applies theme colors and metadata without mutating the source scene', () => {
        const service = new theme_engine_service_1.ThemeEngineService({});
        const result = service.applyTheme(baseScene, modernTheme);
        expect(result.room.wallColor).toBe('#333333');
        expect(result.objects[0].material.color).toBe('#F7E7CE');
        expect(result.theme.activeThemeKey).toBe('quiet-luxury');
        expect(baseScene.theme.activeThemeKey).toBeNull();
    });
});
//# sourceMappingURL=theme-engine.service.spec.js.map