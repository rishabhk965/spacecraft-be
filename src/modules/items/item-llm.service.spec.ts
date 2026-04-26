import { ItemLLMService } from './item-llm.service';

describe('ItemLLMService', () => {
  it('normalizes unsafe generated output before persistence', () => {
    const service = new ItemLLMService();

    const result = service.normalizeDefinition({
      type: 'Wild Chair',
      category: 'invalid' as never,
      shapeType: 'pyramid' as never,
      renderMode: 'impossible' as never,
      dimensions: { width: 99, height: -1, depth: 0, unit: 'm' },
      position: { x: 99, y: -3, z: Number.NaN, unit: 'm' },
      rotation: { x: 999, y: -999, z: 0, unit: 'deg' },
      meta: {},
    });

    expect(result.type).toBe('wild-chair');
    expect(result.category).toBe('furniture');
    expect(result.shapeType).toBe('box');
    expect(result.renderMode).toBe('primitive');
    expect(result.dimensions.width).toBe(4);
    expect(result.dimensions.height).toBe(0.1);
    expect(result.position.x).toBe(5);
    expect(result.position.y).toBe(0);
    expect(result.position.z).toBe(0);
    expect(result.rotation.x).toBe(360);
    expect(result.rotation.y).toBe(-360);
  });

  it('generates item definitions from a prompt while skipping existing item types', async () => {
    const service = new ItemLLMService();

    const result = await service.generateItems({
      space: { name: 'Office', description: 'Office with chair desk lamp' } as never,
      existingItems: [{ type: 'chair' }] as never,
    });

    expect(result.map((item) => item.type)).toEqual(['desk', 'lamp']);
  });
});
