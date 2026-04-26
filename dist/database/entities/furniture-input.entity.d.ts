import { SpaceEntity } from './space.entity';
export declare class FurnitureInputEntity {
    id: string;
    space: SpaceEntity;
    spaceId: string;
    label: string;
    tags: string[];
    source: 'user' | 'vision';
    createdAt: Date;
}
