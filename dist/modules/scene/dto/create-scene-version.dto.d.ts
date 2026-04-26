import { SceneJsonInterface } from '../../../common/interfaces/scene.interface';
export declare class CreateSceneVersionDto {
    source: 'ai' | 'user-edit' | 'theme' | 'recommendation';
    sceneJson: SceneJsonInterface;
    confidenceScore?: number;
}
