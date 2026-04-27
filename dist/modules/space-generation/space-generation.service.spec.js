"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const space_generation_service_1 = require("./space-generation.service");
describe('SpaceGenerationService', () => {
    it('generates a scene from text inputs when no images are provided', async () => {
        const spacesService = {
            findOwned: jest.fn(async () => ({
                id: 'space-1',
                name: 'Office',
                description: 'Office with desk',
                themeId: 'theme-1',
                items: [],
            })),
            updateItems: jest.fn(async (_spaceId, _userId, dto) => ({
                id: 'space-1',
                themeId: 'theme-1',
                items: dto.items.map((item) => ({
                    ...item,
                    shapeType: 'box',
                    dimensions: { width: 1, height: 1, depth: 1, unit: 'm' },
                    position: [0, 0.5, 0],
                    rotation: [0, 0, 0],
                    material: { color: '#94A3B8', finish: 'matte' },
                    confidence: 0.72,
                })),
            })),
        };
        const imageUploadService = { findOwnedImages: jest.fn(async () => []) };
        const spaceVisionService = {
            analyzeImages: jest.fn(async () => ({
                detectedItems: [],
                spatialLayout: [],
                roomType: 'unknown',
                theme: 'unspecified',
                zones: [],
                renderBlueprint: { confidence: 0, notes: [] },
            })),
        };
        const itemLLMService = {
            generateItems: jest.fn(async () => [
                {
                    type: 'desk',
                    name: 'Desk',
                    category: 'furniture',
                    dimensions: { width: 1, height: 1, depth: 1, unit: 'm' },
                    position: { x: 0, y: 0, z: 0, unit: 'm' },
                    rotation: { x: 0, y: 0, z: 0, unit: 'deg' },
                    shapeType: 'box',
                    renderMode: 'primitive',
                    isInteractable: true,
                    meta: {},
                },
            ]),
        };
        const itemsService = {
            findEntitiesBySpace: jest.fn().mockResolvedValueOnce([]),
            createSceneVersionFromSceneJson: jest.fn(async () => ({ id: 'scene-1' })),
        };
        const sceneJson = { room: { layoutConfidence: 0.8 }, objects: [], constraints: [], theme: { activeThemeKey: null, appliedAt: null }, recommendationContext: { acceptedIds: [], rejectedIds: [] } };
        const spaceCompositionService = { composeSpaceItems: jest.fn(() => sceneJson) };
        const themeEngineService = {
            getThemeById: jest.fn(async () => ({ id: 'theme-1', key: 'quiet-luxury', name: 'Quiet Luxury', focus: 'Comfort' })),
            applyTheme: jest.fn((scene) => scene),
        };
        const service = new space_generation_service_1.SpaceGenerationService(spacesService, imageUploadService, spaceVisionService, itemsService, itemLLMService, spaceCompositionService, themeEngineService);
        const result = await service.generate('space-1', 'user-1', {
            description: 'Office with desk',
            items: ['desk'],
            themeId: 'theme-1',
            imageIds: [],
        });
        expect(imageUploadService.findOwnedImages).toHaveBeenCalledWith('space-1', 'user-1', []);
        expect(spaceVisionService.analyzeImages).toHaveBeenCalledWith([]);
        expect(spacesService.updateItems).toHaveBeenCalledWith('space-1', 'user-1', expect.objectContaining({
            items: expect.arrayContaining([expect.objectContaining({ name: 'Desk' })]),
        }));
        expect(result.sceneVersion).toEqual({ id: 'scene-1' });
    });
});
//# sourceMappingURL=space-generation.service.spec.js.map