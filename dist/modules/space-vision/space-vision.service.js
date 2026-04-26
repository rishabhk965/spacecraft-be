"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpaceVisionService = void 0;
const common_1 = require("@nestjs/common");
const item_llm_service_1 = require("../items/item-llm.service");
let SpaceVisionService = class SpaceVisionService {
    itemLLMService;
    constructor(itemLLMService) {
        this.itemLLMService = itemLLMService;
    }
    async analyzeImages(images) {
        if (!images.length) {
            return {
                detectedItems: [],
                spatialLayout: [],
                roomType: 'unknown',
                theme: 'unspecified',
                zones: [],
                renderBlueprint: { confidence: 0, notes: ['No images provided. Falling back to text-only generation.'] },
            };
        }
        const labels = this.inferLabelsFromImages(images);
        const detectedItems = labels.map((label, index) => this.itemLLMService.normalizeDefinition({
            type: label,
            name: label,
            position: { x: index - 1, y: 0, z: index % 2, unit: 'm' },
            meta: {
                grouping: this.groupingForLabel(label),
                description: `${label} inferred from uploaded room imagery.`,
                llm: { provider: 'mock-vision', confidence: 0.72, promptVersion: 'space-vision-v1' },
            },
        }));
        return {
            detectedItems,
            spatialLayout: detectedItems.map((item) => ({
                itemType: item.type,
                position: item.position,
                confidence: item.meta.llm?.confidence ?? 0.72,
                reason: `${item.name} placement inferred from image composition.`,
            })),
            roomType: this.inferRoomType(labels),
            theme: this.inferTheme(images),
            zones: this.inferZones(detectedItems),
            renderBlueprint: {
                confidence: 0.72,
                notes: [
                    `${images.length} image${images.length === 1 ? '' : 's'} analyzed.`,
                    'Vision output is mocked but shaped for a future vision-capable LLM provider.',
                ],
            },
        };
    }
    inferLabelsFromImages(images) {
        const text = images
            .map((image) => `${image.storageKey} ${String(image.metadata.originalName ?? '')}`.toLowerCase())
            .join(' ');
        const labels = new Set();
        if (/bed|bedroom/.test(text))
            labels.add('bed');
        if (/office|study|desk|work/.test(text)) {
            labels.add('desk');
            labels.add('chair');
            labels.add('lamp');
        }
        if (/living|sofa|lounge/.test(text)) {
            labels.add('sofa');
            labels.add('table');
            labels.add('tv-screen');
        }
        if (/kitchen|counter|stove|sink/.test(text)) {
            labels.add('kitchen-counter');
            labels.add('sink');
            labels.add('stove');
        }
        if (/plant|decor|style|inspiration/.test(text))
            labels.add('plant');
        if (!labels.size) {
            labels.add('chair');
            labels.add('table');
            labels.add('lamp');
        }
        return [...labels].slice(0, 10);
    }
    inferRoomType(labels) {
        if (labels.includes('bed'))
            return 'bedroom';
        if (labels.includes('kitchen-counter'))
            return 'kitchen';
        if (labels.includes('desk'))
            return 'work-study';
        if (labels.includes('sofa'))
            return 'living-room';
        return 'general-purpose-room';
    }
    inferTheme(images) {
        const text = images.map((image) => String(image.metadata.originalName ?? '')).join(' ').toLowerCase();
        if (/industrial|concrete|metal/.test(text))
            return 'industrial';
        if (/minimal|white|clean/.test(text))
            return 'minimal';
        if (/warm|wood|cozy/.test(text))
            return 'warm-modern';
        return 'modern';
    }
    inferZones(items) {
        const grouped = new Map();
        items.forEach((item) => {
            const grouping = item.meta.grouping ?? this.groupingForLabel(item.type);
            grouped.set(grouping, [...(grouped.get(grouping) ?? []), item.type]);
        });
        return [...grouped.entries()].map(([key, itemTypes]) => ({
            key,
            label: key.replace(/-/g, ' '),
            itemTypes,
        }));
    }
    groupingForLabel(label) {
        if (/bed/.test(label))
            return 'sleep-zone';
        if (/desk|chair|lamp/.test(label))
            return 'workspace-zone';
        if (/sofa|tv|table/.test(label))
            return 'lounge-zone';
        if (/counter|sink|stove/.test(label))
            return 'prep-zone';
        return 'decor-zone';
    }
};
exports.SpaceVisionService = SpaceVisionService;
exports.SpaceVisionService = SpaceVisionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [item_llm_service_1.ItemLLMService])
], SpaceVisionService);
//# sourceMappingURL=space-vision.service.js.map