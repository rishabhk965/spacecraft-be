"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockVisionModelService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let MockVisionModelService = class MockVisionModelService {
    async analyze(inputs) {
        const detectedObjects = inputs.furnitureInputs.length
            ? inputs.furnitureInputs.map((input, index) => this.objectFromFurniture(input, index))
            : ['sofa', 'table', 'lamp'].map((category, index) => this.objectFromLabel(category, category, index));
        return {
            room: {
                width: 5,
                depth: 4,
                height: 2.8,
                layoutConfidence: inputs.assets.length > 0 ? 0.72 : 0.45,
                wallColor: '#F8FAFC',
                floorMaterial: '#CBD5E1',
            },
            objects: detectedObjects,
            constraints: [
                { type: 'walkway', description: 'Keep a 0.8m walking path through the room center' },
                { type: 'no-overlap', description: 'Furniture bounding boxes should not overlap' },
            ],
            theme: {
                activeThemeKey: null,
                appliedAt: null,
            },
            recommendationContext: {
                acceptedIds: [],
                rejectedIds: [],
            },
        };
    }
    objectFromFurniture(input, index) {
        const category = (input.tags[0] ?? 'unknown');
        return this.objectFromLabel(category, input.label, index);
    }
    objectFromLabel(category, label, index) {
        return {
            id: (0, uuid_1.v4)(),
            category,
            label,
            position: { x: index - 1, y: 0, z: index % 2 },
            rotation: { x: 0, y: 0, z: 0 },
            scale: { x: 1, y: 1, z: 1 },
            material: { color: '#94A3B8', finish: 'matte' },
            confidence: category === 'unknown' ? 0.45 : 0.75,
            source: 'user',
        };
    }
};
exports.MockVisionModelService = MockVisionModelService;
exports.MockVisionModelService = MockVisionModelService = __decorate([
    (0, common_1.Injectable)()
], MockVisionModelService);
//# sourceMappingURL=mock-vision-model.service.js.map