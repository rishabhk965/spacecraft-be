import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthUser } from '../auth/auth.types';
import { ImageUploadService } from './image-upload.service';
import { UploadedImageFile } from './image-upload.types';
export declare class ImageUploadController {
    private readonly imageUploadService;
    constructor(imageUploadService: ImageUploadService);
    upload(user: AuthUser, id: string, files?: UploadedImageFile[]): Promise<ApiResponseDto<{
        imageIds: string[];
        status: "uploaded";
        images: import("./image-upload.types").UploadedSpaceImage[];
    }>>;
}
