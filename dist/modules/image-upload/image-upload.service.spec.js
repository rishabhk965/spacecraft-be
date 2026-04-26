"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const image_upload_service_1 = require("./image-upload.service");
describe('ImageUploadService', () => {
    const assetsRepository = {
        count: jest.fn(),
        create: jest.fn((value) => value),
        save: jest.fn(),
        find: jest.fn(),
    };
    const spacesService = { findOwned: jest.fn(async () => ({ id: 'space-1' })) };
    const configService = { get: jest.fn() };
    function createService() {
        jest.clearAllMocks();
        return new image_upload_service_1.ImageUploadService(assetsRepository, spacesService, configService);
    }
    it('rejects unsupported image types before storage', async () => {
        const service = createService();
        assetsRepository.count.mockResolvedValue(0);
        await expect(service.uploadImages('space-1', 'user-1', [
            {
                originalname: 'room.gif',
                mimetype: 'image/gif',
                size: 100,
                buffer: Buffer.from('fake'),
            },
        ])).rejects.toThrow(common_1.BadRequestException);
    });
    it('enforces a maximum of six images per space', async () => {
        const service = createService();
        assetsRepository.count.mockResolvedValue(6);
        await expect(service.uploadImages('space-1', 'user-1', [
            {
                originalname: 'room.png',
                mimetype: 'image/png',
                size: 100,
                buffer: Buffer.from('fake'),
            },
        ])).rejects.toThrow('A space can have at most 6 images');
    });
});
//# sourceMappingURL=image-upload.service.spec.js.map