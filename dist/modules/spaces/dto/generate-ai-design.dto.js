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
exports.GenerateAiDesignDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const space_item_dto_1 = require("./space-item.dto");
class GenerateAiDesignDto {
    currentItems;
    roomPhotos;
}
exports.GenerateAiDesignDto = GenerateAiDesignDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [space_item_dto_1.SpaceItemDto] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => space_item_dto_1.SpaceItemDto),
    __metadata("design:type", Array)
], GenerateAiDesignDto.prototype, "currentItems", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String], example: ['uploaded-image-id'] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], GenerateAiDesignDto.prototype, "roomPhotos", void 0);
//# sourceMappingURL=generate-ai-design.dto.js.map