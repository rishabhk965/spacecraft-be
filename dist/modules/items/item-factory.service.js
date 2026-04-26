"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemFactoryService = void 0;
const common_1 = require("@nestjs/common");
const default_item_library_1 = require("./default-item-library");
let ItemFactoryService = class ItemFactoryService {
    createDefaults(spaceType) {
        if (!default_item_library_1.DEFAULT_SPACE_TYPES.includes(spaceType)) {
            throw new common_1.BadRequestException(`Unsupported default space type: ${spaceType}`);
        }
        return default_item_library_1.DEFAULT_ITEM_LIBRARY[spaceType].map((definition) => ({
            ...definition,
            dimensions: { ...definition.dimensions },
            position: { ...definition.position },
            rotation: { ...definition.rotation },
            meta: { ...definition.meta },
        }));
    }
};
exports.ItemFactoryService = ItemFactoryService;
exports.ItemFactoryService = ItemFactoryService = __decorate([
    (0, common_1.Injectable)()
], ItemFactoryService);
//# sourceMappingURL=item-factory.service.js.map