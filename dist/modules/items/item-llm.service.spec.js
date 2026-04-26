"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const item_llm_service_1 = require("./item-llm.service");
describe('ItemLLMService', () => {
    it('normalizes unsafe generated output before persistence', () => {
        const service = new item_llm_service_1.ItemLLMService();
        const result = service.normalizeDefinition({
            type: 'Wild Chair',
            category: 'invalid',
            shapeType: 'pyramid',
            renderMode: 'impossible',
            dimensions: { width: 99, height: -1, depth: 0, unit: 'm' },
            position: { x: 99, y: -3, z: Number.NaN, unit: 'm' },
            rotation: { x: 999, y: -999, z: 0, unit: 'deg' },
            meta: {},
        });
        expect(result.type).toBe('wild-chair');
        expect(result.category).toBe('furniture');
        expect(result.shapeType).toBe('box');
        expect(result.renderMode).toBe('primitive');
        expect(result.dimensions.width).toBe(4);
        expect(result.dimensions.height).toBe(0.1);
        expect(result.position.x).toBe(5);
        expect(result.position.y).toBe(0);
        expect(result.position.z).toBe(0);
        expect(result.rotation.x).toBe(360);
        expect(result.rotation.y).toBe(-360);
    });
    it('generates item definitions from a prompt while skipping existing item types', async () => {
        const service = new item_llm_service_1.ItemLLMService();
        const result = await service.generateItems({
            space: { name: 'Office', description: 'Office with chair desk lamp' },
            existingItems: [{ type: 'chair' }],
        });
        expect(result.map((item) => item.type)).toEqual(['desk', 'lamp']);
    });
});
//# sourceMappingURL=item-llm.service.spec.js.map