"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ai_design_service_1 = require("./ai-design.service");
const cozyTheme = {
    id: 'theme-1',
    key: 'cozy-nook',
    name: 'The Cozy Nook',
    focus: 'Warm reading corner',
    keyElements: ['Soft textures', 'Warm lighting'],
    designSpecs: {
        lighting: 'warm',
        colorPalette: ['#fbbf24'],
        texture: 'fleece',
    },
};
const cyberpunkTheme = {
    ...cozyTheme,
    key: 'cyberpunk',
    name: 'Cyberpunk',
};
describe('AiDesignService', () => {
    let service;
    beforeEach(() => {
        service = new ai_design_service_1.AiDesignService();
    });
    it('includes collision-avoidance prompt text and layout metadata', async () => {
        const result = await service.generateDesign({
            theme: cozyTheme,
            currentItems: [{ name: 'Bed', position: [0, 0, 0], rotation: [0, 0, 0] }],
        });
        expect(result.improvements.join(' ')).toContain('collision-avoidance engine');
        expect(result.layout).toEqual(expect.arrayContaining([
            expect.objectContaining({
                name: 'Bed',
                rotation: expect.any(Array),
                dimensions: expect.objectContaining({ unit: 'm' }),
                shapeType: expect.any(String),
                mass: expect.any(Number),
                isDraggable: expect.any(Boolean),
                collision: expect.objectContaining({ buffer: 0.5 }),
            }),
        ]));
    });
    it('promotes cozy lighting and blanket suggestions into renderable layout items', async () => {
        const result = await service.generateDesign({
            theme: cozyTheme,
            currentItems: [{ name: 'Bed', position: [0, 0, 0], rotation: [0, 0, 0] }],
        });
        expect(result.recommendations.map((item) => item.name)).toEqual(expect.arrayContaining(['Warm Stand Lamp', 'Fleece Blanket']));
        expect(result.layout.map((item) => item.name)).toEqual(expect.arrayContaining(['Warm Stand Lamp', 'Fleece Blanket']));
    });
    it('promotes cyberpunk lighting and furniture suggestions into renderable layout items', async () => {
        const result = await service.generateDesign({
            theme: cyberpunkTheme,
            currentItems: [{ name: 'Chair', position: [0, 0, 0], rotation: [0, 0, 0] }],
        });
        expect(result.recommendations.map((item) => item.name)).toEqual(expect.arrayContaining(['Neon Sign', 'Metal Desk']));
        expect(result.layout.map((item) => item.name)).toEqual(expect.arrayContaining(['Neon Sign', 'Metal Desk']));
    });
});
//# sourceMappingURL=ai-design.service.spec.js.map