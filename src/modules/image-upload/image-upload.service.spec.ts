import { BadRequestException } from '@nestjs/common';
import { ImageUploadService } from './image-upload.service';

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
    return new ImageUploadService(assetsRepository as never, spacesService as never, configService as never);
  }

  it('rejects unsupported image types before storage', async () => {
    const service = createService();
    assetsRepository.count.mockResolvedValue(0);

    await expect(
      service.uploadImages('space-1', 'user-1', [
        {
          originalname: 'room.gif',
          mimetype: 'image/gif',
          size: 100,
          buffer: Buffer.from('fake'),
        },
      ]),
    ).rejects.toThrow(BadRequestException);
  });

  it('enforces a maximum of six images per space', async () => {
    const service = createService();
    assetsRepository.count.mockResolvedValue(6);

    await expect(
      service.uploadImages('space-1', 'user-1', [
        {
          originalname: 'room.png',
          mimetype: 'image/png',
          size: 100,
          buffer: Buffer.from('fake'),
        },
      ]),
    ).rejects.toThrow('A space can have at most 6 images');
  });
});
