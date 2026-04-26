import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
export declare const DEFAULT_SPACE_TYPES: readonly ["private-office-cabin", "open-office-desk-area", "classroom", "library-reading-room", "bedroom", "living-room", "kitchen", "bathroom", "hall", "dining-room", "garage", "storage-room", "workshop", "game-room", "home-theater-room", "gym-room"];
export type DefaultSpaceType = (typeof DEFAULT_SPACE_TYPES)[number];
export declare const DEFAULT_ITEM_LIBRARY: Record<DefaultSpaceType, ItemDefinitionInterface[]>;
