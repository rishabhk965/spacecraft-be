"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.THEME_DEFINITIONS = void 0;
exports.THEME_DEFINITIONS = [
    {
        key: 'cozy',
        name: 'Cozy',
        palette: {
            primary: '#8B5E3C',
            secondary: '#F1D7B6',
            accent: '#D97706',
            wall: '#FFF7ED',
            floor: '#7C4A25',
        },
        layoutRules: { spacing: 'balanced', focalPoint: 'seating' },
        furnitureStyleRules: { sofa: 'soft rounded fabric', chair: 'upholstered accent' },
        decorativeElements: [
            { category: 'lamp', label: 'Warm floor lamp', reason: 'Adds layered ambient lighting', impact: 'high' },
            { category: 'rug', label: 'Textured area rug', reason: 'Makes the room feel warmer', impact: 'medium' },
        ],
    },
    {
        key: 'minimal',
        name: 'Minimal',
        palette: {
            primary: '#111827',
            secondary: '#F9FAFB',
            accent: '#9CA3AF',
            wall: '#FFFFFF',
            floor: '#E5E7EB',
        },
        layoutRules: { spacing: 'airy', focalPoint: 'window' },
        furnitureStyleRules: { desk: 'clean lines', shelf: 'closed storage' },
        decorativeElements: [
            { category: 'plant', label: 'Single sculptural plant', reason: 'Adds life without clutter', impact: 'medium' },
        ],
    },
    {
        key: 'workspace',
        name: 'Workspace',
        palette: {
            primary: '#1D4ED8',
            secondary: '#DBEAFE',
            accent: '#F59E0B',
            wall: '#EFF6FF',
            floor: '#CBD5E1',
        },
        layoutRules: { spacing: 'balanced', focalPoint: 'desk' },
        furnitureStyleRules: { desk: 'ergonomic focused', chair: 'supportive task chair' },
        decorativeElements: [
            { category: 'lamp', label: 'Task lamp', reason: 'Improves focus and work lighting', impact: 'high' },
            { category: 'shelf', label: 'Vertical storage shelf', reason: 'Keeps work surfaces clear', impact: 'medium' },
        ],
    },
    {
        key: 'royal',
        name: 'Royal',
        palette: {
            primary: '#4C1D95',
            secondary: '#FDE68A',
            accent: '#B45309',
            wall: '#FAF5FF',
            floor: '#78350F',
        },
        layoutRules: { spacing: 'balanced', focalPoint: 'seating' },
        furnitureStyleRules: { sofa: 'tufted velvet', chair: 'ornate accent' },
        decorativeElements: [
            { category: 'decor', label: 'Gold framed wall art', reason: 'Creates a premium focal accent', impact: 'medium' },
            { category: 'rug', label: 'Patterned statement rug', reason: 'Anchors the royal palette', impact: 'high' },
        ],
    },
    {
        key: 'modern',
        name: 'Modern',
        palette: {
            primary: '#0F172A',
            secondary: '#E2E8F0',
            accent: '#14B8A6',
            wall: '#F8FAFC',
            floor: '#94A3B8',
        },
        layoutRules: { spacing: 'airy', focalPoint: 'window' },
        furnitureStyleRules: { sofa: 'low profile modular', table: 'geometric' },
        decorativeElements: [
            { category: 'lamp', label: 'Slim metal floor lamp', reason: 'Adds modern vertical contrast', impact: 'medium' },
            { category: 'plant', label: 'Tall indoor plant', reason: 'Softens the modern edges', impact: 'medium' },
        ],
    },
];
//# sourceMappingURL=theme-definitions.js.map