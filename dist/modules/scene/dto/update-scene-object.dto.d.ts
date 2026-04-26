import { SceneMaterialInterface, Vector3Interface } from '../../../common/interfaces/scene.interface';
export declare class UpdateSceneObjectDto {
    position?: Vector3Interface;
    rotation?: Vector3Interface;
    scale?: Vector3Interface;
    material?: SceneMaterialInterface;
}
