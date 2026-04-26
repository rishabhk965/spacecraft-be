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
exports.ThemeDefinitionEntity = void 0;
const typeorm_1 = require("typeorm");
let ThemeDefinitionEntity = class ThemeDefinitionEntity {
    key;
    name;
    palette;
    layoutRules;
    styleRules;
    decorRules;
    updatedAt;
};
exports.ThemeDefinitionEntity = ThemeDefinitionEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'varchar', length: 60 }),
    __metadata("design:type", String)
], ThemeDefinitionEntity.prototype, "key", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], ThemeDefinitionEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ThemeDefinitionEntity.prototype, "palette", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ThemeDefinitionEntity.prototype, "layoutRules", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ThemeDefinitionEntity.prototype, "styleRules", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], ThemeDefinitionEntity.prototype, "decorRules", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ThemeDefinitionEntity.prototype, "updatedAt", void 0);
exports.ThemeDefinitionEntity = ThemeDefinitionEntity = __decorate([
    (0, typeorm_1.Entity)('theme_definitions')
], ThemeDefinitionEntity);
//# sourceMappingURL=theme-definition.entity.js.map