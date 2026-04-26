import { SpaceAssetEntity } from '../../database/entities/space-asset.entity';
import { ItemLLMService } from '../items/item-llm.service';
import { SpaceVisionAnalysis } from './space-vision.types';
export declare class SpaceVisionService {
    private readonly itemLLMService;
    constructor(itemLLMService: ItemLLMService);
    analyzeImages(images: SpaceAssetEntity[]): Promise<SpaceVisionAnalysis>;
    private inferLabelsFromImages;
    private inferRoomType;
    private inferTheme;
    private inferZones;
    private groupingForLabel;
}
