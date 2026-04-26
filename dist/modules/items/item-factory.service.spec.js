"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const item_factory_service_1 = require("./item-factory.service");
describe('ItemFactoryService', () => {
    it('creates valid default items for a closed-set space type', () => {
        const service = new item_factory_service_1.ItemFactoryService();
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
        const service = new item_factory_service_1.ItemFactoryService();
        expect(() => service.createDefaults('spaceship')).toThrow(common_1.BadRequestException);
    });
});
//# sourceMappingURL=item-factory.service.spec.js.map