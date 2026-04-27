"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseStrictJson = parseStrictJson;
exports.fallbackShapeForItem = fallbackShapeForItem;
exports.normalizeItemShape = normalizeItemShape;
exports.normalizeEnrichedItems = normalizeEnrichedItems;
exports.fallbackBeautifiedItems = fallbackBeautifiedItems;
exports.normalizeRecommendations = normalizeRecommendations;
exports.normalizeDesignVerdict = normalizeDesignVerdict;
const spatial_engine_types_1 = require("./spatial-engine.types");
const DEFAULT_MATERIAL = { color: '#94A3B8', finish: 'matte' };
const MAX_COLLISION_ITERATIONS = 80;
function parseStrictJson(text) {
    const trimmed = text.trim();
    const withoutFence = trimmed
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '');
    return JSON.parse(withoutFence);
}
function fallbackShapeForItem(itemName) {
    const normalized = normalizeName(itemName);
    if (normalized.includes('lamp') || normalized.includes('light')) {
        return { shapeType: 'cylinder', dimensions: { width: 0.3, height: 1.4, depth: 0.3, unit: 'm' } };
    }
    if (normalized.includes('rug') || normalized.includes('mat') || normalized.includes('blanket')) {
        return { shapeType: 'box', dimensions: { width: 2.4, height: 0.04, depth: 1.7, unit: 'm' } };
    }
    if (normalized.includes('plant') || normalized.includes('vase') || normalized.includes('cactus')) {
        return { shapeType: 'cylinder', dimensions: { width: 0.45, height: 0.9, depth: 0.45, unit: 'm' } };
    }
    if (normalized.includes('sofa')) {
        return { shapeType: 'box', dimensions: { width: 2.1, height: 0.8, depth: 0.9, unit: 'm' } };
    }
    if (normalized.includes('bed')) {
        return { shapeType: 'box', dimensions: { width: 2.1, height: 0.55, depth: 1.6, unit: 'm' } };
    }
    if (normalized.includes('desk') || normalized.includes('table')) {
        return { shapeType: 'box', dimensions: { width: 1.4, height: 0.75, depth: 0.75, unit: 'm' } };
    }
    if (normalized.includes('chair')) {
        return { shapeType: 'box', dimensions: { width: 0.55, height: 0.95, depth: 0.55, unit: 'm' } };
    }
    if (normalized.includes('sphere') || normalized.includes('globe')) {
        return { shapeType: 'sphere', dimensions: { width: 0.6, height: 0.6, depth: 0.6, unit: 'm' } };
    }
    return { shapeType: 'box', dimensions: { width: 0.8, height: 0.8, depth: 0.8, unit: 'm' } };
}
function normalizeItemShape(itemName, value, provider = 'gemini') {
    const fallback = fallbackShapeForItem(itemName);
    const record = asRecord(value);
    const dimensions = asRecord(record?.dimensions);
    const shapeType = normalizeShape(record?.shapeType, fallback.shapeType);
    const normalizedDimensions = normalizeDimensions(dimensions, fallback.dimensions);
    return {
        shapeType,
        dimensions: normalizedDimensions,
        confidence: clampNumber(record?.confidence, 0, 1, provider === 'gemini' ? 0.72 : 0.45),
        provider,
    };
}
function normalizeEnrichedItems(values, existingItems = []) {
    const existingByName = new Map(existingItems.map((item) => [normalizeName(item.name), item]));
    const normalizedItems = values.reduce((items, value, index) => {
        const record = asRecord(value);
        const name = stringOr(record?.name, existingItems[index]?.name ?? `Item ${index + 1}`).trim();
        if (!name)
            return items;
        const existing = existingByName.get(normalizeName(name));
        const shape = normalizeItemShape(name, record, record?.provider === 'fallback' ? 'fallback' : 'gemini');
        const material = normalizeMaterial(record?.material, existing?.material);
        const position = normalizePosition(record?.position, existing?.position, shape.dimensions, index);
        const rotation = normalizeVector(record?.rotation, existing?.rotation ?? [0, 0, 0], -360, 360);
        items.push({
            name,
            position,
            rotation,
            shapeType: shape.shapeType,
            dimensions: shape.dimensions,
            material,
            mass: clampNumber(record?.mass, 0, 500, existing?.mass ?? massForItem(name, shape.shapeType, shape.dimensions)),
            isDraggable: typeof record?.isDraggable === 'boolean' ? record.isDraggable : existing?.isDraggable ?? !isStaticItem(name),
            collision: normalizeCollision(record?.collision, existing?.collision),
            confidence: shape.confidence,
            ai: {
                provider: shape.provider,
                promptVersion: 'spatial-engine-v1',
                reasoning: typeof record?.reasoning === 'string' ? record.reasoning : undefined,
            },
        });
        return items;
    }, []);
    return separateCollisions(normalizedItems);
}
function fallbackBeautifiedItems(items) {
    const total = Math.max(items.length, 1);
    const fallbackItems = items.map((item, index) => {
        const shape = normalizeItemShape(item.name, item, 'fallback');
        const radius = Math.min(3.2, 1.2 + total * 0.22);
        const angle = total === 1 ? 0 : (index / total) * Math.PI * 2;
        const x = Number((Math.cos(angle) * radius).toFixed(2));
        const z = Number((Math.sin(angle) * radius).toFixed(2));
        return {
            ...item,
            shapeType: shape.shapeType,
            dimensions: shape.dimensions,
            position: normalizePosition([x, 0, z], item.position, shape.dimensions, index),
            rotation: normalizeVector(item.rotation, [0, 0, 0], -360, 360),
            material: item.material ?? DEFAULT_MATERIAL,
            mass: item.mass ?? massForItem(item.name, shape.shapeType, shape.dimensions),
            isDraggable: item.isDraggable ?? !isStaticItem(item.name),
            collision: item.collision ?? { buffer: spatial_engine_types_1.SPATIAL_COLLISION_BUFFER, adjusted: false, overlapsResolved: 0 },
            confidence: item.confidence ?? shape.confidence,
            ai: { provider: 'fallback', promptVersion: 'spatial-engine-v1', reasoning: 'Deterministic local layout fallback.' },
        };
    });
    return separateCollisions(fallbackItems);
}
function normalizeRecommendations(value, fallbackNames, themeName) {
    const record = asRecord(value);
    const source = Array.isArray(record?.recommendations) ? record.recommendations : Array.isArray(value) ? value : [];
    const recommendations = source
        .map((item) => {
        const itemRecord = asRecord(item);
        const name = stringOr(itemRecord?.name, '').trim();
        if (!name)
            return null;
        return {
            name,
            reason: stringOr(itemRecord?.reason, `${name} reinforces ${themeName} without changing the core room layout.`),
        };
    })
        .filter((item) => Boolean(item));
    return recommendations.length
        ? recommendations
        : fallbackNames.map((name) => ({
            name,
            reason: `${name} reinforces ${themeName} without changing the core room layout.`,
        }));
}
function normalizeDesignVerdict(value) {
    const record = asRecord(value);
    return {
        score: clampNumber(record?.score, 0, 100, 70),
        verdict: stringOr(record?.verdict, 'The layout is usable and ready for refinement.'),
        strengths: normalizeStringList(record?.strengths),
        issues: normalizeStringList(record?.issues),
        improvements: normalizeStringList(record?.improvements),
    };
}
function normalizePosition(value, fallback, dimensions, index) {
    const deterministicFallback = fallback ?? [index - 1, dimensions.height / 2, index % 2];
    const vector = normalizeVector(value, deterministicFallback, -5000, 5000);
    return [
        clampNumber(vector[0], spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.minX, spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.maxX, 0),
        Number((dimensions.height / 2).toFixed(3)),
        clampNumber(vector[2], spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.minZ, spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.maxZ, 0),
    ];
}
function separateCollisions(items) {
    const separated = items.map((item) => ({ ...item, position: [...item.position] }));
    for (let iteration = 0; iteration < MAX_COLLISION_ITERATIONS; iteration += 1) {
        let moved = false;
        for (let i = 0; i < separated.length; i += 1) {
            for (let j = i + 1; j < separated.length; j += 1) {
                const first = separated[i];
                const second = separated[j];
                const firstDimensions = first.dimensions ?? fallbackShapeForItem(first.name).dimensions;
                const secondDimensions = second.dimensions ?? fallbackShapeForItem(second.name).dimensions;
                const requiredX = firstDimensions.width / 2 + secondDimensions.width / 2 + spatial_engine_types_1.SPATIAL_COLLISION_BUFFER;
                const requiredZ = firstDimensions.depth / 2 + secondDimensions.depth / 2 + spatial_engine_types_1.SPATIAL_COLLISION_BUFFER;
                const deltaX = second.position[0] - first.position[0];
                const deltaZ = second.position[2] - first.position[2];
                const overlapX = requiredX - Math.abs(deltaX);
                const overlapZ = requiredZ - Math.abs(deltaZ);
                if (overlapX <= 0 || overlapZ <= 0)
                    continue;
                if (overlapX <= overlapZ) {
                    const direction = deltaX === 0 ? (j % 2 === 0 ? 1 : -1) : Math.sign(deltaX);
                    second.position[0] = clampNumber(second.position[0] + direction * (overlapX + 0.01), spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.minX, spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.maxX, second.position[0]);
                }
                else {
                    const direction = deltaZ === 0 ? (j % 2 === 0 ? 1 : -1) : Math.sign(deltaZ);
                    second.position[2] = clampNumber(second.position[2] + direction * (overlapZ + 0.01), spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.minZ, spatial_engine_types_1.SPATIAL_ROOM_BOUNDS.maxZ, second.position[2]);
                }
                second.collision = {
                    buffer: spatial_engine_types_1.SPATIAL_COLLISION_BUFFER,
                    adjusted: true,
                    overlapsResolved: (second.collision?.overlapsResolved ?? 0) + 1,
                };
                moved = true;
            }
        }
        if (!moved)
            break;
    }
    return separated.map((item) => ({
        ...item,
        position: [
            Number(item.position[0].toFixed(3)),
            Number(item.position[1].toFixed(3)),
            Number(item.position[2].toFixed(3)),
        ],
    }));
}
function normalizeVector(value, fallback, min, max) {
    const source = Array.isArray(value) ? value : fallback;
    return [0, 1, 2].map((index) => clampNumber(source[index], min, max, fallback[index]));
}
function normalizeDimensions(value, fallback) {
    return {
        width: clampNumber(value?.width, 0.05, 5, fallback.width),
        height: clampNumber(value?.height, 0.02, 4, fallback.height),
        depth: clampNumber(value?.depth, 0.05, 5, fallback.depth),
        unit: value?.unit === 'cm' ? 'cm' : 'm',
    };
}
function normalizeShape(value, fallback) {
    return value === 'box' || value === 'cylinder' || value === 'sphere' ? value : fallback;
}
function normalizeMaterial(value, fallback) {
    const record = asRecord(value);
    const finish = record?.finish;
    return {
        color: typeof record?.color === 'string' ? record.color : fallback?.color ?? DEFAULT_MATERIAL.color,
        finish: finish === 'matte' || finish === 'gloss' || finish === 'fabric' || finish === 'wood' || finish === 'metal'
            ? finish
            : fallback?.finish ?? DEFAULT_MATERIAL.finish,
    };
}
function normalizeCollision(value, fallback) {
    const record = asRecord(value);
    return {
        buffer: clampNumber(record?.buffer, 0, 2, fallback?.buffer ?? spatial_engine_types_1.SPATIAL_COLLISION_BUFFER),
        adjusted: typeof record?.adjusted === 'boolean' ? record.adjusted : fallback?.adjusted ?? false,
        overlapsResolved: Math.round(clampNumber(record?.overlapsResolved, 0, 100, fallback?.overlapsResolved ?? 0)),
    };
}
function massForItem(name, shapeType, dimensions) {
    if (isStaticItem(name))
        return 0;
    return massForShape(shapeType, dimensions);
}
function massForShape(shapeType, dimensions) {
    const volume = dimensions.width * dimensions.height * dimensions.depth;
    const density = shapeType === 'sphere' ? 8 : shapeType === 'cylinder' ? 12 : 18;
    return Number(Math.max(0.1, volume * density).toFixed(2));
}
function isStaticItem(name) {
    const normalized = normalizeName(name);
    return normalized.includes('rug') || normalized.includes('blanket') || normalized.includes('neon') || normalized.includes('sign');
}
function normalizeStringList(value) {
    if (Array.isArray(value))
        return value.filter((item) => typeof item === 'string' && item.trim().length > 0);
    if (typeof value === 'string' && value.trim())
        return [value.trim()];
    return [];
}
function asRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value) ? value : undefined;
}
function stringOr(value, fallback) {
    return typeof value === 'string' ? value : fallback;
}
function clampNumber(value, min, max, fallback) {
    return typeof value === 'number' && Number.isFinite(value) ? Math.min(Math.max(value, min), max) : fallback;
}
function normalizeName(value) {
    return value.trim().toLowerCase();
}
//# sourceMappingURL=spatial-engine-validator.js.map