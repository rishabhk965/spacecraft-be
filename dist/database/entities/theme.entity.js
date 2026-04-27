"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeEntity = void 0;
const typeorm_1 = require("typeorm");
const space_entity_1 = require("./space.entity");
let ThemeEntity = class ThemeEntity {
    id;
    key;
    name;
    focus;
    keyElements;
    designSpecs;
    spaces;
    createdAt;
    updatedAt;
};
exports.ThemeEntity = ThemeEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ThemeEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, unique: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ThemeEntity.prototype, "key", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], ThemeEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], ThemeEntity.prototype, "focus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', array: true }),
    __metadata("design:type", Array)
], ThemeEntity.prototype, "keyElements", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ThemeEntity.prototype, "designSpecs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => space_entity_1.SpaceEntity, (space) => space.theme),
    __metadata("design:type", Array)
], ThemeEntity.prototype, "spaces", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ThemeEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ThemeEntity.prototype, "updatedAt", void 0);
exports.ThemeEntity = ThemeEntity = __decorate([
    (0, typeorm_1.Entity)('themes')
], ThemeEntity);
//# sourceMappingURL=theme.entity.js.map