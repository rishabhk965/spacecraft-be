import { BadRequestException } from '@nestjs/common';
import { ItemFactoryService } from './item-factory.service';

describe('ItemFactoryService', () => {
  it('creates valid default items for a closed-set space type', () => {
    const service = new ItemFactoryService();

    const items = service.createDefaults('private-office-cabin');

    expect(items).toHaveLength(4);
    expect(items[0]).toMatchObject({
      type: 'office-desk',
      category: 'furniture',
      shapeType: 'box',
      renderMode: 'primitive',
      isInteractable: true,
    });
    expect(items[0].dimensions.unit).toBe('m');
    expect(items[0].meta.grouping).toBe('workspace-zone');
  });

  it('rejects unsupported space types', () => {
    const service = new ItemFactoryService();

    expect(() => service.createDefaults('spaceship' as never)).toThrow(BadRequestException);
  });
});
