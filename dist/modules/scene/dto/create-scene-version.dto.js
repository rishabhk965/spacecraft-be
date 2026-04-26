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
exports.CreateSceneVersionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateSceneVersionDto {
    source;
    sceneJson;
    confidenceScore;
}
exports.CreateSceneVersionDto = CreateSceneVersionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user-edit' }),
    (0, class_validator_1.IsIn)(['ai', 'user-edit', 'theme', 'recommendation']),
    __metadata("design:type", String)
], CreateSceneVersionDto.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateSceneVersionDto.prototype, "sceneJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0.82 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateSceneVersionDto.prototype, "confidenceScore", void 0);
//# sourceMappingURL=create-scene-version.dto.js.map