"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemLLMService = void 0;
const common_1 = require("@nestjs/common");
const item_interface_1 = require("../../common/interfaces/item.interface");
let ItemLLMService = class ItemLLMService {
    async generateItems(input) {
        const existingTypes = new Set(input.existingItems.map((item) => item.type));
        const labels = extractItemLabels(input.prompt ?? input.space.description ?? input.space.name);
        const candidates = labels.length > 0 ? labels : ['chair', 'desk', 'lamp'];
        const generated = candidates
            .filter((label) => !existingTypes.has(slugify(label)))
            .slice(0, 8)
            .map((label, index) => this.definitionFromLabel(label, index));
        return generated.map((definition) => this.normalizeDefinition(definition));
    }
    async enrichItem(input) {
        return this.normalizeDefinition(this.definitionFromLabel(input.label, 0, input.prompt));
    }
    normalizeDefinition(definition) {
        const category = normalizeLiteral(definition.category, item_interface_1.ITEM_CATEGORIES, categoryForType(definition.type));
        const shapeType = normalizeLiteral(definition.shapeType, item_interface_1.ITEM_SHAPE_TYPES, shapeForCategory(category));
        const renderMode = normalizeLiteral(definition.renderMode, item_interface_1.ITEM_RENDER_MODES, 'primitive');
        const type = slugify(definition.type ?? definition.name ?? 'object') || 'object';
        return {
            type,
            name: definition.name ?? humanize(type),
            category,
            dimensions: {
                width: clampPositive(definition.dimensions?.width, 0.2, 4, 0.8),
                height: clampPositive(definition.dimensions?.height, 0.1, 3, 0.8),
                depth: clampPositive(definition.dimensions?.depth, 0.05, 4, 0.8),
                unit: definition.dimensions?.unit === 'cm' ? 'cm' : 'm',
            },
            position: {
                x: clampNumber(definition.position?.x, -5, 5, 0),
                y: clampNumber(definition.position?.y, 0, 3, 0),
                z: clampNumber(definition.position?.z, -5, 5, 0),
                unit: definition.position?.unit === 'cm' ? 'cm' : 'm',
            },
            rotation: {
                x: clampNumber(definition.rotation?.x, -360, 360, 0),
                y: clampNumber(definition.rotation?.y, -360, 360, 0),
                z: clampNumber(definition.rotation?.z, -360, 360, 0),
                unit: definition.rotation?.unit === 'rad' ? 'rad' : 'deg',
            },
            shapeType,
            renderMode,
            isInteractable: definition.isInteractable ?? true,
            meta: {
                ...definition.meta,
                description: definition.meta?.description ?? `${humanize(type)} generated from semantic item analysis.`,
                grouping: definition.meta?.grouping ?? groupingForCategory(category),
                llm: {
                    provider: 'mock',
                    confidence: 0.7,
                    promptVersion: 'items-v1',
                    ...definition.meta?.llm,
                },
            },
        };
    }
    definitionFromLabel(label, index, prompt) {
        const type = slugify(label);
        const category = categoryForType(type);
        const dimensions = dimensionsForType(type, category);
        return {
            type,
            name: humanize(type),
            category,
            dimensions,
            position: {
                x: Number(((index % 3) * 1.2 - 1.2).toFixed(2)),
                y: 0,
                z: Number((Math.floor(index / 3) * 1.1).toFixed(2)),
                unit: 'm',
            },
            rotation: { x: 0, y: 0, z: 0, unit: 'deg' },
            shapeType: shapeForCategory(category),
            renderMode: 'primitive',
            isInteractable: true,
            meta: {
                grouping: groupingForCategory(category),
                description: prompt
                    ? `${humanize(type)} inferred from "${prompt}".`
                    : `${humanize(type)} inferred from the space description.`,
            },
        };
    }
};
exports.ItemLLMService = ItemLLMService;
exports.ItemLLMService = ItemLLMService = __decorate([
    (0, common_1.Injectable)()
], ItemLLMService);
function extractItemLabels(value) {
    const matches = value.match(/chair|bed|table|desk|bookshelf|cabinet|sofa|lamp|plant|tv|screen|sink|stove|counter|rug/gi);
    return [...new Set(matches ?? [])];
}
function normalizeLiteral(value, allowed, fallback) {
    return allowed.includes(value) ? value : fallback;
}
function categoryForType(type) {
    const value = type?.toLowerCase() ?? '';
    if (/(door|window|wall|floor|partition)/.test(value))
        return 'room-structure';
    if (/(sink|stove|counter|tv|screen|computer|lamp)/.test(value))
        return 'utility';
    if (/(plant|painting|rug|decor|frame)/.test(value))
        return 'decor';
    if (/(chair|bed|table|desk|bookshelf|cabinet|sofa|shelf)/.test(value))
        return 'furniture';
    return 'furniture';
}
function shapeForCategory(category) {
    if (category === 'decor')
        return 'sphere';
    if (category === 'utility')
        return 'cylinder';
    return 'box';
}
function groupingForCategory(category) {
    if (category === 'room-structure')
        return 'structure-zone';
    if (category === 'utility')
        return 'utility-zone';
    if (category === 'decor')
        return 'decor-zone';
    return 'furniture-zone';
}
function dimensionsForType(type, category) {
    if (type.includes('bed'))
        return { width: 2, height: 0.6, depth: 1.5, unit: 'm' };
    if (type.includes('sofa'))
        return { width: 2, height: 0.8, depth: 0.9, unit: 'm' };
    if (type.includes('desk') || type.includes('table'))
        return { width: 1.3, height: 0.75, depth: 0.75, unit: 'm' };
    if (type.includes('chair'))
        return { width: 0.5, height: 1, depth: 0.5, unit: 'm' };
    if (type.includes('lamp'))
        return { width: 0.3, height: 1.2, depth: 0.3, unit: 'm' };
    if (category === 'room-structure')
        return { width: 1, height: 2, depth: 0.08, unit: 'm' };
    return { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' };
}
function clampPositive(value, min, max, fallback) {
    return clampNumber(value, min, max, fallback);
}
function clampNumber(value, min, max, fallback) {
    if (typeof value !== 'number' || Number.isNaN(value))
        return fallback;
    return Math.min(Math.max(value, min), max);
}
function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
function humanize(value) {
    return value
        .split('-')
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}
//# sourceMappingURL=item-llm.service.js.map