import { NotFoundException } from '@nestjs/common';
import { ItemEntity } from '../../database/entities/item.entity';
import { ItemFactoryService } from './item-factory.service';
import { ItemLLMService } from './item-llm.service';
import { ItemsService } from './items.service';
import { SpaceCompositionService } from './space-composition.service';

describe('ItemsService', () => {
  const itemRepository = {
    create: jest.fn((value) => value),
    save: jest.fn(async (value) =>
      Array.isArray(value)
        ? value.map((item, index) => ({ id: `item-${index}`, createdAt: new Date(), updatedAt: new Date(), ...item }))
        : { id: 'item-1', createdAt: new Date(), updatedAt: new Date(), ...value },
    ),
    find: jest.fn(async () => []),
    findOne: jest.fn(),
    merge: jest.fn((target, source) => ({ ...target, ...source })),
  };
  const sceneVersionRepository = {
    findOne: jest.fn(),
    create: jest.fn((value) => value),
    save: jest.fn(async (value) => ({ id: 'scene-1', createdAt: new Date(), ...value })),
  };
  const spacesService = {
    findOwned: jest.fn(async () => ({ id: 'space-1', name: 'Office', description: 'Office with desk' })),
  };

  function createService() {
    jest.clearAllMocks();
    return new ItemsService(
      itemRepository as never,
      sceneVersionRepository as never,
      spacesService as never,
      new ItemFactoryService(),
      new ItemLLMService(),
      new SpaceCompositionService(),
    );
  }

  it('creates an owned item with default rotation and metadata', async () => {
    const service = createService();

    const result = await service.create('user-1', {
      spaceId: 'space-1',
      type: 'office-chair',
      category: 'furniture',
      dimensions: { width: 0.5, height: 1, depth: 0.5, unit: 'm' },
      position: { x: 1, y: 0, z: 0, unit: 'm' },
      shapeType: 'box',
      renderMode: 'primitive',
    });

    expect(spacesService.findOwned).toHaveBeenCalledWith('space-1', 'user-1');
    expect(result).toMatchObject({
      id: 'item-1',
      type: 'office-chair',
      name: null,
      rotation: { x: 0, y: 0, z: 0, unit: 'deg' },
      meta: {},
    });
  });

  it('lists items only after checking space ownership', async () => {
    const service = createService();
    (itemRepository.find as jest.Mock).mockResolvedValueOnce([{ id: 'item-1', type: 'chair' }] as ItemEntity[]);

    await service.listBySpace('space-1', 'user-1');

    expect(spacesService.findOwned).toHaveBeenCalledWith('space-1', 'user-1');
    expect(itemRepository.find).toHaveBeenCalledWith({
      where: { spaceId: 'space-1' },
      order: { createdAt: 'ASC' },
    });
  });

  it('throws when updating an item that does not exist', async () => {
    const service = createService();
    itemRepository.findOne.mockResolvedValueOnce(null);

    await expect(service.update('missing', 'user-1', {})).rejects.toThrow(NotFoundException);
  });
});
