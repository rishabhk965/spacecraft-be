"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_ITEM_LIBRARY = exports.DEFAULT_SPACE_TYPES = void 0;
exports.DEFAULT_SPACE_TYPES = [
    'private-office-cabin',
    'open-office-desk-area',
    'classroom',
    'library-reading-room',
    'bedroom',
    'living-room',
    'kitchen',
    'bathroom',
    'hall',
    'dining-room',
    'garage',
    'storage-room',
    'workshop',
    'game-room',
    'home-theater-room',
    'gym-room',
];
exports.DEFAULT_ITEM_LIBRARY = {
    'private-office-cabin': [
        item('office-desk', 'Office desk', 'furniture', 1.4, 0.75, 0.75, 0, 0, 0, 'workspace-zone'),
        item('office-chair', 'Office chair', 'furniture', 0.55, 1, 0.55, 0, 0, -0.9, 'workspace-zone'),
        item('bookshelf', 'Bookshelf', 'furniture', 1.1, 1.8, 0.35, -1.8, 0, 1.2, 'storage-zone'),
        item('window', 'Window', 'fixture', 1.6, 1.2, 0.08, 1.8, 1.1, 1.9, 'natural-light-zone', 'box', false),
    ],
    'open-office-desk-area': [
        item('desk', 'Shared desk', 'furniture', 1.6, 0.75, 0.8, -0.9, 0, 0, 'workspace-zone'),
        item('desk', 'Shared desk', 'furniture', 1.6, 0.75, 0.8, 0.9, 0, 0, 'workspace-zone'),
        item('chair', 'Task chair', 'furniture', 0.5, 1, 0.5, -0.9, 0, -0.9, 'workspace-zone'),
        item('chair', 'Task chair', 'furniture', 0.5, 1, 0.5, 0.9, 0, -0.9, 'workspace-zone'),
    ],
    classroom: [
        item('teacher-desk', 'Teacher desk', 'furniture', 1.4, 0.75, 0.7, 0, 0, 1.8, 'teaching-zone'),
        item('student-desk', 'Student desk row', 'furniture', 2.4, 0.75, 0.7, 0, 0, 0.3, 'learning-zone'),
        item('chair', 'Student seating row', 'furniture', 2.4, 0.9, 0.45, 0, 0, -0.5, 'learning-zone'),
        item('wall-partition', 'Teaching wall', 'room-structure', 4, 2.4, 0.1, 0, 1.2, 2.2, 'teaching-zone', 'box', false),
    ],
    'library-reading-room': [
        item('bookshelf', 'Book wall', 'furniture', 3.2, 2, 0.4, -1.8, 0, 0, 'storage-zone'),
        item('table', 'Reading table', 'furniture', 1.8, 0.75, 0.9, 0.5, 0, 0, 'reading-zone'),
        item('chair', 'Reading chair', 'furniture', 0.55, 0.95, 0.55, 0.5, 0, -0.9, 'reading-zone'),
        item('lamp', 'Reading lamp', 'utility', 0.3, 1.4, 0.3, 1.5, 0, 0.4, 'reading-zone', 'cylinder'),
    ],
    bedroom: [
        item('bed', 'Bed', 'furniture', 2, 0.6, 1.5, 0, 0, 0, 'sleep-zone'),
        item('cabinet', 'Wardrobe', 'furniture', 1.3, 2, 0.55, -1.9, 0, 0.8, 'storage-zone'),
        item('lamp', 'Bedside lamp', 'utility', 0.28, 0.7, 0.28, 1.35, 0, -0.6, 'sleep-zone', 'cylinder'),
    ],
    'living-room': [
        item('sofa', 'Sofa', 'furniture', 2.1, 0.8, 0.9, 0, 0, -0.8, 'conversation-zone'),
        item('table', 'Coffee table', 'furniture', 1.1, 0.35, 0.65, 0, 0, 0.2, 'conversation-zone'),
        item('tv-screen', 'TV screen', 'utility', 1.4, 0.8, 0.08, 0, 0.9, 1.9, 'media-zone', 'box', true),
        item('plant', 'Indoor plant', 'decor', 0.45, 1.1, 0.45, -1.7, 0, 0.8, 'decor-zone', 'cylinder'),
    ],
    kitchen: [
        item('kitchen-counter', 'Kitchen counter', 'utility', 2.4, 0.9, 0.65, 0, 0, 1.1, 'prep-zone'),
        item('sink', 'Sink', 'fixture', 0.65, 0.25, 0.45, -0.7, 0.92, 1.1, 'prep-zone', 'box', false),
        item('stove', 'Stove', 'utility', 0.75, 0.85, 0.65, 0.8, 0, 1.1, 'cooking-zone'),
    ],
    bathroom: [
        item('sink', 'Sink vanity', 'fixture', 0.8, 0.85, 0.5, -0.8, 0, 0.9, 'wash-zone'),
        item('cabinet', 'Storage cabinet', 'furniture', 0.65, 1.6, 0.35, 1.1, 0, 0.9, 'storage-zone'),
        item('door', 'Door', 'room-structure', 0.9, 2.1, 0.08, 0, 1, -1.8, 'entry-zone', 'box', false),
    ],
    hall: [
        item('floor-zone-marker', 'Circulation path', 'room-structure', 3, 0.02, 1.1, 0, 0, 0, 'walkway-zone', 'box', false),
        item('cabinet', 'Console cabinet', 'furniture', 1.2, 0.9, 0.35, -1.1, 0, 0.8, 'storage-zone'),
        item('painting-frame', 'Wall frame', 'decor', 0.8, 0.6, 0.06, 1.2, 1.2, 0.8, 'decor-zone', 'box', false),
    ],
    'dining-room': [
        item('table', 'Dining table', 'furniture', 1.8, 0.75, 1, 0, 0, 0, 'dining-zone'),
        item('chair', 'Dining chair', 'furniture', 0.5, 0.9, 0.5, -1.1, 0, 0, 'dining-zone'),
        item('chair', 'Dining chair', 'furniture', 0.5, 0.9, 0.5, 1.1, 0, 0, 'dining-zone'),
        item('lamp', 'Pendant light', 'utility', 0.35, 0.45, 0.35, 0, 1.7, 0, 'dining-zone', 'sphere', false),
    ],
    garage: [
        item('storage-shelf', 'Storage shelf', 'utility', 2, 1.8, 0.45, -1.8, 0, 0.8, 'storage-zone'),
        item('floor-zone-marker', 'Vehicle bay', 'room-structure', 2.6, 0.02, 4.5, 0.6, 0, -0.2, 'vehicle-zone', 'box', false),
        item('cabinet', 'Tool cabinet', 'utility', 0.8, 1.2, 0.45, 1.9, 0, 1.1, 'tool-zone'),
    ],
    'storage-room': [
        item('shelf', 'Storage rack', 'utility', 2.4, 1.9, 0.5, -1.4, 0, 0, 'storage-zone'),
        item('cabinet', 'Tall cabinet', 'furniture', 0.9, 1.8, 0.5, 1.4, 0, 0, 'storage-zone'),
        item('floor-zone-marker', 'Access path', 'room-structure', 1, 0.02, 3, 0, 0, -0.8, 'walkway-zone', 'box', false),
    ],
    workshop: [
        item('workbench', 'Workbench', 'utility', 1.8, 0.9, 0.75, 0, 0, 0.8, 'work-zone'),
        item('cabinet', 'Tool cabinet', 'utility', 1.1, 1.4, 0.45, -1.6, 0, 0.8, 'tool-zone'),
        item('lamp', 'Task lamp', 'utility', 0.3, 1.3, 0.3, 0.8, 0, 0.2, 'work-zone', 'cylinder'),
    ],
    'game-room': [
        item('sofa', 'Lounge sofa', 'furniture', 2, 0.8, 0.9, 0, 0, -1, 'lounge-zone'),
        item('tv-screen', 'Game display', 'utility', 1.6, 0.9, 0.08, 0, 1, 1.8, 'media-zone', 'box', true),
        item('table', 'Game table', 'furniture', 1.2, 0.55, 0.75, 0, 0, 0.2, 'game-zone'),
    ],
    'home-theater-room': [
        item('sofa', 'Theater seating', 'furniture', 2.4, 0.9, 0.95, 0, 0, -1.2, 'viewing-zone'),
        item('tv-screen', 'Projection screen', 'utility', 2.6, 1.4, 0.08, 0, 1.2, 2.1, 'screen-zone', 'box', false),
        item('lamp', 'Low floor light', 'utility', 0.25, 0.6, 0.25, -1.8, 0, -0.3, 'ambient-zone', 'cylinder'),
    ],
    'gym-room': [
        item('floor-zone-marker', 'Workout mat zone', 'room-structure', 2, 0.03, 1.2, 0, 0, 0, 'workout-zone', 'box', true),
        item('storage-shelf', 'Equipment shelf', 'utility', 1.4, 1.4, 0.45, -1.8, 0, 0.8, 'storage-zone'),
        item('mirror', 'Wall mirror', 'decor', 1.6, 1.4, 0.06, 1.9, 1, 0.7, 'form-check-zone', 'box', false),
    ],
};
function item(type, name, category, width, height, depth, x, y, z, grouping, shapeType = 'box', isInteractable = true) {
    return {
        type,
        name,
        category,
        dimensions: { width, height, depth, unit: 'm' },
        position: { x, y, z, unit: 'm' },
        rotation: { x: 0, y: 0, z: 0, unit: 'deg' },
        shapeType,
        renderMode: shapeType === 'custom-mesh' ? 'mesh-placeholder' : 'primitive',
        isInteractable,
        meta: {
            grouping,
            description: `${name} rendered as a ${shapeType} primitive placeholder.`,
        },
    };
}
//# sourceMappingURL=default-item-library.js.map