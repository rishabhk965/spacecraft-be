import { AiDesignInsightInterface, SpaceItemInterface } from '../../common/interfaces/space-item.interface';
import { ThemeEntity } from '../../database/entities/theme.entity';
export interface GenerateAiDesignInput {
    theme: ThemeEntity;
    currentItems: SpaceItemInterface[];
    roomPhotos?: string[];
}
export declare class AiDesignService {
    generateDesign(input: GenerateAiDesignInput): Promise<AiDesignInsightInterface>;
    private buildPrompt;
    private recommendMissingItems;
    private themeSpecificSuggestionNames;
    private itemFromRecommendation;
    private dedupeItems;
    private requestGeminiLayout;
    private layoutForItem;
    private layoutFromItem;
    private radiusForTheme;
    private heightForItem;
}
