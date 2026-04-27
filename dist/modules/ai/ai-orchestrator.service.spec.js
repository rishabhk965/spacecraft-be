"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ai_orchestrator_service_1 = require("./ai-orchestrator.service");
describe('AiOrchestratorService', () => {
    const theme = {
        id: 'theme-1',
        key: 'cozy',
        name: 'Cozy Nook',
        focus: 'Warm intimate clarity',
        keyElements: ['Warm lamp', 'Area rug'],
        designSpecs: {
            lighting: 'soft',
            colorPalette: ['#111111', '#222222', '#333333'],
            texture: 'woven',
        },
    };
    it('falls back to deterministic geometry when Gemini fails', async () => {
        const provider = { generateJson: jest.fn().mockRejectedValue(new Error('rate limited')) };
        const service = new ai_orchestrator_service_1.AiOrchestratorService(provider);
        await expect(service.getItemShape('Lamp')).resolves.toEqual({
            shapeType: 'cylinder',
            dimensions: { width: 0.3, height: 1.4, depth: 0.3, unit: 'm' },
            confidence: 0.45,
            provider: 'fallback',
        });
    });
    it('beautifies items with Gemini output while enforcing room bounds', async () => {
        const provider = {
            generateJson: jest.fn().mockResolvedValue({
                items: [
                    {
                        name: 'Desk',
                        shapeType: 'box',
                        dimensions: { width: 1.4, height: 0.75, depth: 0.7, unit: 'm' },
                        position: [20, 0, 20],
                        rotation: [0, 90, 0],
                    },
                ],
            }),
        };
        const service = new ai_orchestrator_service_1.AiOrchestratorService(provider);
        await expect(service.beautifySpace({
            theme,
            items: [{ name: 'Desk', position: [0, 0, 0], rotation: [0, 0, 0] }],
        })).resolves.toMatchObject({
            items: [
                {
                    name: 'Desk',
                    shapeType: 'box',
                    position: [5, 0.375, 5],
                    rotation: [0, 90, 0],
                },
            ],
        });
    });
    it('returns fallback recommendations when Gemini does not provide valid additions', async () => {
        const provider = { generateJson: jest.fn().mockResolvedValue({ recommendations: [] }) };
        const service = new ai_orchestrator_service_1.AiOrchestratorService(provider);
        await expect(service.generateRecommendations({ theme, items: [{ name: 'Desk', position: [0, 0, 0], rotation: [0, 0, 0] }] })).resolves.toEqual([
            {
                name: 'Warm Stand Lamp',
                reason: 'Warm Stand Lamp reinforces Cozy Nook without changing the core room layout.',
            },
            {
                name: 'Fleece Blanket',
                reason: 'Fleece Blanket reinforces Cozy Nook without changing the core room layout.',
            },
        ]);
    });
});
//# sourceMappingURL=ai-orchestrator.service.spec.js.map