"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const space_generation_service_1 = require("./space-generation.service");
describe('SpaceGenerationService', () => {
    it('generates a scene from text inputs when no images are provided', async () => {
        const spacesService = {
            findOwned: jest.fn(async () => ({ id: 'space-1', name: 'Office', description: 'Office with desk' })),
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
            findEntitiesBySpace: jest.fn().mockResolvedValueOnce([]).mockResolvedValueOnce([{ id: 'item-1' }]),
            createManyFromDefinitions: jest.fn(async () => []),
            createSceneVersionFromSceneJson: jest.fn(async () => ({ id: 'scene-1' })),
        };
        const spaceCompositionService = { compose: jest.fn(() => ({ room: { layoutConfidence: 0.8 }, objects: [] })) };
        const service = new space_generation_service_1.SpaceGenerationService(spacesService, imageUploadService, spaceVisionService, itemsService, itemLLMService, spaceCompositionService);
        const result = await service.generate('space-1', 'user-1', {
            description: 'Office with desk',
            items: ['desk'],
            theme: 'modern',
            imageIds: [],
        });
        expect(imageUploadService.findOwnedImages).toHaveBeenCalledWith('space-1', 'user-1', []);
        expect(spaceVisionService.analyzeImages).toHaveBeenCalledWith([]);
        expect(itemsService.createManyFromDefinitions).toHaveBeenCalledWith('space-1', 'user-1', expect.arrayContaining([expect.objectContaining({ type: 'desk' })]));
        expect(result.sceneVersion).toEqual({ id: 'scene-1' });
    });
});
//# sourceMappingURL=space-generation.service.spec.js.map