"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SPATIAL_ROOM_BOUNDS = exports.SPATIAL_COLLISION_BUFFER = exports.SPATIAL_ENGINE_SYSTEM_INSTRUCTION = void 0;
exports.SPATIAL_ENGINE_SYSTEM_INSTRUCTION = "You are a 3D Spatial Engine and collision-avoidance engine. You operate in a 10x10 meter room. For any item, return its primitive shape and realistic metric dimensions. For any list of items, provide a 'beautified' layout in JSON format. Ensure items are logically placed (e.g., chairs near tables, rugs on floor), calculate bounding boxes from item dimensions, keep at least 0.5 units of walking-path buffer between major furniture pieces, and do not overlap or clip. Output strictly valid JSON.";
exports.SPATIAL_COLLISION_BUFFER = 0.5;
exports.SPATIAL_ROOM_BOUNDS = {
    minX: -5,
    maxX: 5,
    minZ: -5,
    maxZ: 5,
};
//# sourceMappingURL=spatial-engine.types.js.map