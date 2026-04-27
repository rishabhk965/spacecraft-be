"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceCompositionService = void 0;
const common_1 = require("@nestjs/common");
let SpaceCompositionService = class SpaceCompositionService {
    compose(items) {
        return {
            room: {
                width: 6,
                depth: 5,
                height: 2.8,
                layoutConfidence: items.length > 0 ? 0.8 : 0.4,
                wallColor: '#F8FAFC',
                floorMaterial: '#CBD5E1',
            },
            objects: items.map((item) => ({
                id: item.id,
                category: this.toSceneCategory(item.type),
                label: item.name ?? item.type,
                position: {
                    x: item.position.x,
                    y: item.position.y,
                    z: item.position.z,
                },
                rotation: {
                    x: item.rotation.x,
                    y: item.rotation.y,
                    z: item.rotation.z,
                },
                scale: {
                    x: item.dimensions.width,
                    y: item.dimensions.height,
                    z: item.dimensions.depth,
                },
                material: {
                    color: item.meta.material?.color ?? '#94A3B8',
                    finish: item.meta.material?.finish ?? 'matte',
                },
                confidence: item.meta.llm?.confidence ?? 0.85,
                source: item.meta.llm ? 'vision' : 'user',
            })),
            constraints: [
                {
                    type: 'walkway',
                    objectIds: items.map((item) => item.id),
                    description: 'Keep a clear walking path through the primary layout zone',
                },
                {
                    type: 'no-overlap',
                    objectIds: items.map((item) => item.id),
                    description: 'Renderable item bounding boxes should not overlap',
                },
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
    composeSpaceItems(items, themeKey = null) {
        return {
            room: {
                width: 10,
                depth: 10,
                height: 2.8,
                layoutConfidence: items.length > 0 ? averageConfidence(items) : 0.4,
                wallColor: '#F8FAFC',
                floorMaterial: '#CBD5E1',
            },
            objects: items.map((item) => ({
                id: item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
                category: this.toSceneCategory(item.name),
                label: item.name,
                shapeType: item.shapeType ?? 'box',
                position: {
                    x: item.position[0],
                    y: item.position[1],
                    z: item.position[2],
                },
                rotation: {
                    x: item.rotation[0],
                    y: item.rotation[1],
                    z: item.rotation[2],
                },
                scale: {
                    x: item.dimensions?.width ?? 0.8,
                    y: item.dimensions?.height ?? 0.8,
                    z: item.dimensions?.depth ?? 0.8,
                },
                material: {
                    color: item.material?.color ?? '#94A3B8',
                    finish: item.material?.finish ?? 'matte',
                },
                confidence: item.confidence ?? 0.72,
                source: item.ai?.provider === 'fallback' ? 'theme' : 'vision',
            })),
            constraints: [
                {
                    type: 'walkway',
                    objectIds: items.map((item) => item.name),
                    description: 'Keep a clear walking path through the 10x10 meter room',
                },
                {
                    type: 'no-overlap',
                    objectIds: items.map((item) => item.name),
                    description: 'Renderable item bounding boxes should not overlap',
                },
            ],
            theme: {
                activeThemeKey: themeKey,
                appliedAt: themeKey ? new Date().toISOString() : null,
            },
            recommendationContext: {
                acceptedIds: [],
                rejectedIds: [],
            },
        };
    }
    composeDefinitions(definitions, themeKey = null) {
        return {
            room: {
                width: 6,
                depth: 5,
                height: 2.8,
                layoutConfidence: definitions.length > 0 ? 0.78 : 0.4,
                wallColor: '#F8FAFC',
                floorMaterial: '#CBD5E1',
            },
            objects: definitions.map((definition) => ({
                id: definition.type,
                category: this.toSceneCategory(definition.type),
                label: definition.name ?? definition.type,
                position: {
                    x: definition.position.x,
                    y: definition.position.y,
                    z: definition.position.z,
                },
                rotation: {
                    x: definition.rotation.x,
                    y: definition.rotation.y,
                    z: definition.rotation.z,
                },
                scale: {
                    x: definition.dimensions.width,
                    y: definition.dimensions.height,
                    z: definition.dimensions.depth,
                },
                material: {
                    color: definition.meta.material?.color ?? '#94A3B8',
                    finish: definition.meta.material?.finish ?? 'matte',
                },
                confidence: definition.meta.llm?.confidence ?? 0.78,
                source: 'vision',
            })),
            constraints: [
                {
                    type: 'walkway',
                    objectIds: definitions.map((definition) => definition.type),
                    description: 'Keep a clear walking path through the primary layout zone',
                },
                {
                    type: 'no-overlap',
                    objectIds: definitions.map((definition) => definition.type),
                    description: 'Renderable item bounding boxes should not overlap',
                },
            ],
            theme: {
                activeThemeKey: themeKey,
                appliedAt: themeKey ? new Date().toISOString() : null,
            },
            recommendationContext: {
                acceptedIds: [],
                rejectedIds: [],
            },
        };
    }
    toSceneCategory(type) {
        if (type.includes('sofa'))
            return 'sofa';
        if (type.includes('bed'))
            return 'bed';
        if (type.includes('desk'))
            return 'desk';
        if (type.includes('chair'))
            return 'chair';
        if (type.includes('table') || type.includes('counter'))
            return 'table';
        if (type.includes('plant'))
            return 'plant';
        if (type.includes('lamp') || type.includes('light'))
            return 'lamp';
        if (type.includes('rug') || type.includes('floor-zone'))
            return 'rug';
        if (type.includes('shelf') || type.includes('cabinet'))
            return 'shelf';
        if (type.includes('decor') || type.includes('painting') || type.includes('mirror'))
            return 'decor';
        return 'unknown';
    }
};
exports.SpaceCompositionService = SpaceCompositionService;
exports.SpaceCompositionService = SpaceCompositionService = __decorate([
    (0, common_1.Injectable)()
], SpaceCompositionService);
function averageConfidence(items) {
    const total = items.reduce((sum, item) => sum + (item.confidence ?? 0.72), 0);
    return Number((total / items.length).toFixed(2));
}
//# sourceMappingURL=space-composition.service.js.map