import { SpaceItemDto } from './space-item.dto';
export declare class CreateSpaceDto {
    name: string;
    description?: string;
    themeId: string;
    items?: SpaceItemDto[];
}
