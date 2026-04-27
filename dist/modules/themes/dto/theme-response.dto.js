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
exports.ThemeResponseDto = exports.ThemeDesignSpecsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class ThemeDesignSpecsDto {
    lighting;
    colorPalette;
    texture;
}
exports.ThemeDesignSpecsDto = ThemeDesignSpecsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Warm, low-level (lamps, fairy lights)' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeDesignSpecsDto.prototype, "lighting", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['#A45A52', '#2D4B32', '#F2D2BD'] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], ThemeDesignSpecsDto.prototype, "colorPalette", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Soft & layered (velvet, faux fur)' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeDesignSpecsDto.prototype, "texture", void 0);
class ThemeResponseDto {
    id;
    key;
    name;
    focus;
    keyElements;
    designSpecs;
}
exports.ThemeResponseDto = ThemeResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '11111111-1111-4111-8111-111111111111' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'cozy-nook' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeResponseDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'The Cozy Nook' }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Physical & mental comfort; 'The Hug'" }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", String)
], ThemeResponseDto.prototype, "focus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['Chunky knits', 'Plush cushions', 'Rugs'] }),
    (0, class_transformer_1.Expose)(),
    __metadata("design:type", Array)
], ThemeResponseDto.prototype, "keyElements", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ThemeDesignSpecsDto }),
    (0, class_transformer_1.Expose)(),
    (0, class_transformer_1.Type)(() => ThemeDesignSpecsDto),
    __metadata("design:type", ThemeDesignSpecsDto)
], ThemeResponseDto.prototype, "designSpecs", void 0);
//# sourceMappingURL=theme-response.dto.js.map