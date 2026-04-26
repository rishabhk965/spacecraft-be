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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageUploadService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const promises_1 = require("fs/promises");
const path_1 = require("path");
const typeorm_2 = require("typeorm");
const space_asset_entity_1 = require("../../database/entities/space-asset.entity");
const spaces_service_1 = require("../spaces/spaces.service");
const MAX_IMAGES_PER_SPACE = 6;
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
let ImageUploadService = class ImageUploadService {
    assetsRepository;
    spacesService;
    configService;
    constructor(assetsRepository, spacesService, configService) {
        this.assetsRepository = assetsRepository;
        this.spacesService = spacesService;
        this.configService = configService;
    }
    async uploadImages(spaceId, userId, files) {
        await this.spacesService.findOwned(spaceId, userId);
        if (!files.length) {
            throw new common_1.BadRequestException('At least one image is required');
        }
        const existingCount = await this.assetsRepository.count({ where: { spaceId, assetType: 'room-image' } });
        if (existingCount + files.length > MAX_IMAGES_PER_SPACE) {
            throw new common_1.BadRequestException(`A space can have at most ${MAX_IMAGES_PER_SPACE} images`);
        }
        files.forEach((file) => this.validateImage(file));
        const savedImages = await Promise.all(files.map((file) => this.storeImage(spaceId, file)));
        const imageIds = savedImages.map((image) => image.id);
        return { imageIds, status: 'uploaded', images: savedImages.map(toUploadedSpaceImage) };
    }
    async findOwnedImages(spaceId, userId, imageIds) {
        await this.spacesService.findOwned(spaceId, userId);
        if (!imageIds.length) {
            return [];
        }
        const images = await this.assetsRepository.find({
            where: { id: (0, typeorm_2.In)(imageIds), spaceId, assetType: 'room-image' },
            order: { createdAt: 'ASC' },
        });
        if (images.length !== imageIds.length) {
            throw new common_1.BadRequestException('One or more images do not belong to this space');
        }
        return images;
    }
    validateImage(file) {
        if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
            throw new common_1.BadRequestException('Only jpg, png, and webp images are supported');
        }
        if (file.size > MAX_IMAGE_SIZE_BYTES) {
            throw new common_1.BadRequestException('Each image must be 5MB or smaller');
        }
    }
    async storeImage(spaceId, file) {
        const storageRoot = this.configService.get('LOCAL_UPLOAD_DIR') ?? 'uploads';
        const safeFileName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-');
        const storageKey = `spaces/${spaceId}/images/${Date.now()}-${safeFileName}`;
        const absolutePath = (0, path_1.join)(process.cwd(), storageRoot, storageKey);
        await (0, promises_1.mkdir)((0, path_1.join)(absolutePath, '..'), { recursive: true });
        await (0, promises_1.writeFile)(absolutePath, file.buffer);
        return this.assetsRepository.save(this.assetsRepository.create({
            spaceId,
            assetType: 'room-image',
            storageKey,
            url: `/uploads/${storageKey}`,
            metadata: {
                originalName: file.originalname,
                mimeType: file.mimetype,
                size: file.size,
                source: 'image-upload-module',
            },
        }));
    }
};
exports.ImageUploadService = ImageUploadService;
exports.ImageUploadService = ImageUploadService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(space_asset_entity_1.SpaceAssetEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        spaces_service_1.SpacesService,
        config_1.ConfigService])
], ImageUploadService);
function toUploadedSpaceImage(asset) {
    return {
        id: asset.id,
        storageKey: asset.storageKey,
        url: asset.url,
        mimeType: String(asset.metadata.mimeType ?? ''),
        size: Number(asset.metadata.size ?? 0),
    };
}
//# sourceMappingURL=image-upload.service.js.map