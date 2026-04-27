"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const spatial_engine_validator_1 = require("./spatial-engine-validator");
describe('spatial-engine-validator', () => {
    it('clamps generated positions to the 10x10 room and puts furniture on the floor', () => {
        const result = (0, spatial_engine_validator_1.normalizeEnrichedItems)([
            {
                name: 'Lamp',
                shapeType: 'cylinder',
                dimensions: { width: 0.25, height: 1.6, depth: 0.25, unit: 'm' },
                position: [500, 999, -500],
                rotation: [0, 45, 0],
            },
        ]);
        expect(result).toEqual([
            expect.objectContaining({
                name: 'Lamp',
                shapeType: 'cylinder',
                dimensions: { width: 0.25, height: 1.6, depth: 0.25, unit: 'm' },
                position: [5, 0.8, -5],
                rotation: [0, 45, 0],
            }),
        ]);
    });
    it('uses realistic fallback geometry for common item names', () => {
        expect((0, spatial_engine_validator_1.fallbackShapeForItem)('Reading Lamp')).toEqual({
            shapeType: 'cylinder',
            dimensions: { width: 0.3, height: 1.4, depth: 0.3, unit: 'm' },
        });
        expect((0, spatial_engine_validator_1.fallbackShapeForItem)('Area Rug')).toEqual({
            shapeType: 'box',
            dimensions: { width: 2.4, height: 0.04, depth: 1.7, unit: 'm' },
        });
    });
    it('extracts strict JSON even when Gemini wraps it in markdown fences', () => {
        expect((0, spatial_engine_validator_1.parseStrictJson)('```json\n{"shapeType":"sphere"}\n```')).toEqual({
            shapeType: 'sphere',
        });
    });
    it('normalizes design verdict scores and list fields', () => {
        expect((0, spatial_engine_validator_1.normalizeDesignVerdict)({
            score: 123,
            verdict: 'Balanced',
            strengths: ['Clear focal point'],
            issues: 'Missing lighting',
            improvements: ['Add layered lighting'],
        })).toEqual({
            score: 100,
            verdict: 'Balanced',
            strengths: ['Clear focal point'],
            issues: ['Missing lighting'],
            improvements: ['Add layered lighting'],
        });
    });
    it('separates overlapping boxes with a 0.5m buffer', () => {
        const result = (0, spatial_engine_validator_1.normalizeEnrichedItems)([
            {
                name: 'Bed',
                shapeType: 'box',
                dimensions: { width: 2, height: 0.5, depth: 1, unit: 'm' },
                position: [0, 0, 0],
                rotation: [0, 0, 0],
            },
            {
                name: 'Desk',
                shapeType: 'box',
                dimensions: { width: 1, height: 0.75, depth: 1, unit: 'm' },
                position: [0, 0, 0],
                rotation: [0, 0, 0],
            },
        ]);
        const [bed, desk] = result;
        const xDistance = Math.abs(desk.position[0] - bed.position[0]);
        const zDistance = Math.abs(desk.position[2] - bed.position[2]);
        expect(xDistance >= 2 || zDistance >= 1.5).toBe(true);
        expect(desk.collision).toEqual(expect.objectContaining({ buffer: 0.5, adjusted: true }));
    });
});
//# sourceMappingURL=spatial-engine-validator.spec.js.map