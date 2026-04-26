import { BadRequestException, Injectable } from '@nestjs/common';
import { ItemDefinitionInterface } from '../../common/interfaces/item.interface';
import { DEFAULT_ITEM_LIBRARY, DEFAULT_SPACE_TYPES, DefaultSpaceType } from './default-item-library';

@Injectable()
export class ItemFactoryService {
  createDefaults(spaceType: DefaultSpaceType): ItemDefinitionInterface[] {
    if (!DEFAULT_SPACE_TYPES.includes(spaceType)) {
      throw new BadRequestException(`Unsupported default space type: ${spaceType}`);
    }

    return DEFAULT_ITEM_LIBRARY[spaceType].map((definition) => ({
      ...definition,
      dimensions: { ...definition.dimensions },
      position: { ...definition.position },
      rotation: { ...definition.rotation },
      meta: { ...definition.meta },
    }));
  }
}
