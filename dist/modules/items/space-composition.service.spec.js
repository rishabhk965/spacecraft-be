"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const space_composition_service_1 = require("./space-composition.service");
describe('SpaceCompositionService', () => {
    it('converts item entities into frontend-renderable scene json', () => {
        const service = new space_composition_service_1.SpaceCompositionService();
        const item = {
            id: 'item-1',
            type: 'office-chair',
            name: 'Office chair',
            dimensions: { width: 0.5, height: 1, depth: 0.5, unit: 'm' },
            position: { x: 1, y: 0, z: -0.5, unit: 'm' },
            rotation: { x: 0, y: 90, z: 0, unit: 'deg' },
            meta: {
                material: { color: '#123456', finish: 'fabric' },
                llm: { confidence: 0.7 },
            },
        };
        const scene = service.compose([item]);
        expect(scene.objects).toHaveLength(1);
        expect(scene.objects[0]).toMatchObject({
            id: 'item-1',
            category: 'chair',
            label: 'Office chair',
            position: { x: 1, y: 0, z: -0.5 },
            rotation: { x: 0, y: 90, z: 0 },
            scale: { x: 0.5, y: 1, z: 0.5 },
            material: { color: '#123456', finish: 'fabric' },
            confidence: 0.7,
            source: 'vision',
        });
        expect(scene.constraints.map((constraint) => constraint.type)).toEqual(['walkway', 'no-overlap']);
    });
});
//# sourceMappingURL=space-composition.service.spec.js.map