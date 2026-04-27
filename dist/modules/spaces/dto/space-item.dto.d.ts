import { SpaceItemInterface, SpaceItemVector } from '../../../common/interfaces/space-item.interface';
export declare class SpaceItemDto implements SpaceItemInterface {
    name: string;
    position: SpaceItemVector;
    rotation: SpaceItemVector;
    shapeType?: SpaceItemInterface['shapeType'];
    dimensions?: SpaceItemInterface['dimensions'];
    material?: SpaceItemInterface['material'];
    mass?: number;
    isDraggable?: boolean;
    confidence?: number;
    ai?: SpaceItemInterface['ai'];
    collision?: SpaceItemInterface['collision'];
}
