"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiDesignService = void 0;
const common_1 = require("@nestjs/common");
const spatial_engine_validator_1 = require("../ai/spatial-engine-validator");
let AiDesignService = class AiDesignService {
    async generateDesign(input) {
        const prompt = this.buildPrompt(input);
        const recommendations = this.recommendMissingItems(input.theme, input.currentItems);
        const layoutItems = this.dedupeItems([...input.currentItems, ...recommendations.map((item) => this.itemFromRecommendation(item))]);
        const requestedLayout = await this.requestGeminiLayout(input.theme, layoutItems);
        const collisionAwareItems = (0, spatial_engine_validator_1.normalizeEnrichedItems)(requestedLayout, layoutItems);
        const collisionWasAdjusted = collisionAwareItems.some((item) => item.collision?.adjusted);
        return {
            verdict: `Mock Gemini arranged ${collisionAwareItems.length} item${collisionAwareItems.length === 1 ? '' : 's'} for ${input.theme.name}.`,
            improvements: [
                `Prompt prepared for Gemini: ${prompt}`,
                'Grouped high-utility items near the user path and decor items toward visual anchor points.',
                ...(collisionWasAdjusted
                    ? ['A deterministic collision pass adjusted near-overlapping items to preserve the 0.5m walking-path buffer.']
                    : []),
                input.roomPhotos?.length
                    ? `Factored in ${input.roomPhotos.length} room photo reference${input.roomPhotos.length === 1 ? '' : 's'}.`
                    : 'Room photos were not provided, so placement uses theme heuristics only.',
            ],
            recommendations,
            layout: collisionAwareItems.map((item) => this.layoutFromItem(item)),
        };
    }
    buildPrompt({ theme, currentItems, roomPhotos }) {
        const itemNames = currentItems.map((item) => item.name).join(', ') || 'no current items';
        const suggestions = this.themeSpecificSuggestionNames(theme).join(', ') || 'theme-specific accents';
        const photoContext = roomPhotos?.length ? ` Room photos: ${roomPhotos.join(', ')}.` : '';
        return [
            `You are an interior designer. For the theme ${theme.name}, organize these items ${itemNames} in a 3D coordinate system.`,
            `Suggest missing items like ${suggestions}.`,
            'Act as a collision-avoidance engine. Ensure the bounding boxes of items calculated by their dimensions do not overlap.',
            'Provide at least 0.5 units of walking-path buffer between major furniture pieces.',
            'Return JSON with position, rotation, dimensions, shapeType, material, mass, isDraggable, and collision metadata.',
            photoContext,
        ].join(' ');
    }
    recommendMissingItems(theme, currentItems) {
        const currentNames = new Set(currentItems.map((item) => normalizeName(item.name)));
        const themeSuggestions = this.themeSpecificSuggestionNames(theme);
        return themeSuggestions
            .filter((name) => !currentNames.has(normalizeName(name)))
            .map((name) => ({
            name,
            reason: `${name} reinforces ${theme.name} without changing the core room layout.`,
        }));
    }
    themeSpecificSuggestionNames(theme) {
        const themeName = normalizeName(`${theme.key} ${theme.name}`);
        if (themeName.includes('cozy-nook') || themeName.includes('cozy')) {
            return ['Warm Stand Lamp', 'Fleece Blanket'];
        }
        if (themeName.includes('cyberpunk')) {
            return ['Neon Sign', 'Metal Desk'];
        }
        return theme.keyElements.slice(0, 2);
    }
    itemFromRecommendation(recommendation) {
        return {
            name: recommendation.name,
            position: [0, 0, 0],
            rotation: [0, 0, 0],
        };
    }
    dedupeItems(items) {
        const byName = new Map();
        items.forEach((item) => {
            const name = item.name.trim();
            if (name) {
                byName.set(normalizeName(name), { ...item, name });
            }
        });
        return [...byName.values()];
    }
    async requestGeminiLayout(theme, items) {
        return items.map((item, index) => this.layoutForItem(item, index, items.length, theme));
    }
    layoutForItem(item, index, total, theme) {
        const radius = this.radiusForTheme(theme);
        const angle = total <= 1 ? 0 : (index / total) * Math.PI * 2;
        const x = Number((Math.cos(angle) * radius).toFixed(2));
        const z = Number((Math.sin(angle) * radius).toFixed(2));
        const y = this.heightForItem(item.name);
        return {
            name: item.name,
            position: [x, y, z],
            rotation: item.rotation ?? [0, angle, 0],
        };
    }
    layoutFromItem(item) {
        return {
            name: item.name,
            coords: item.position,
            rotation: item.rotation,
            dimensions: item.dimensions ?? { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' },
            shapeType: item.shapeType ?? 'box',
            material: item.material,
            mass: item.mass ?? 0,
            isDraggable: item.isDraggable ?? true,
            collision: item.collision ?? { buffer: 0.5, adjusted: false, overlapsResolved: 0 },
        };
    }
    radiusForTheme(theme) {
        const themeName = normalizeName(`${theme.key} ${theme.name}`);
        if (themeName.includes('cozy'))
            return 1.6;
        if (themeName.includes('cyberpunk'))
            return 2.2;
        return 1.9;
    }
    heightForItem(name) {
        const normalized = normalizeName(name);
        if (normalized.includes('sign'))
            return 1.8;
        if (normalized.includes('lamp'))
            return 0.7;
        if (normalized.includes('blanket') || normalized.includes('rug'))
            return 0.08;
        return 0.35;
    }
};
exports.AiDesignService = AiDesignService;
exports.AiDesignService = AiDesignService = __decorate([
    (0, common_1.Injectable)()
], AiDesignService);
function normalizeName(value) {
    return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
//# sourceMappingURL=ai-design.service.js.map