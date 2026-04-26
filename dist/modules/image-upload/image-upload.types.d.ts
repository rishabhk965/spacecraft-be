export interface UploadedImageFile {
    originalname: string;
    mimetype: string;
    size: number;
    buffer: Buffer;
}
export interface UploadedSpaceImage {
    id: string;
    storageKey: string;
    url: string;
    mimeType: string;
    size: number;
}
