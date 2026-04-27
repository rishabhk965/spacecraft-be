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
exports.ThemeEngineService = void 0;
const common_1 = require("@nestjs/common");
const themes_service_1 = require("./themes.service");
let ThemeEngineService = class ThemeEngineService {
    themesService;
    constructor(themesService) {
        this.themesService = themesService;
    }
    async getThemeById(themeId) {
        return this.themesService.findById(themeId);
    }
    async getThemeByKey(themeKey) {
        return this.themesService.findByKey(themeKey);
    }
    applyTheme(scene, theme) {
        const themedObjects = scene.objects.map((object, index) => this.applyObjectStyle(object, theme, index, scene.objects.length));
        const [wallColor, floorMaterial] = this.getRoomColors(theme);
        return {
            ...scene,
            room: {
                ...scene.room,
                wallColor,
                floorMaterial,
            },
            objects: this.preventObviousOverlaps(themedObjects),
            theme: {
                activeThemeKey: theme.key,
                appliedAt: new Date().toISOString(),
            },
        };
    }
    applyObjectStyle(object, theme, index, total) {
        const palette = theme.designSpecs.colorPalette;
        const spacingMultiplier = this.getSpacingMultiplier(theme);
        const centerOffset = index - (total - 1) / 2;
        return {
            ...object,
            position: {
                ...object.position,
                x: Number((centerOffset * 1.4 * spacingMultiplier).toFixed(2)),
            },
            material: {
                ...object.material,
                color: object.category === 'rug'
                    ? palette[2] ?? palette[0] ?? '#94A3B8'
                    : palette[index % palette.length] ?? '#94A3B8',
                finish: object.category === 'lamp' ? 'metal' : object.material.finish,
            },
        };
    }
    getRoomColors(theme) {
        const palette = theme.designSpecs.colorPalette;
        return [palette[2] ?? palette[0] ?? '#F8FAFC', palette[1] ?? palette[0] ?? '#CBD5E1'];
    }
    getSpacingMultiplier(theme) {
        const focus = theme.focus.toLowerCase();
        if (focus.includes('clarity') || focus.includes('minimal'))
            return 1.25;
        if (focus.includes('intimate') || focus.includes('cozy'))
            return 0.9;
        return 1;
    }
    preventObviousOverlaps(objects) {
        const occupied = new Set();
        return objects.map((object) => {
            const key = `${Math.round(object.position.x)}:${Math.round(object.position.z)}`;
            if (!occupied.has(key)) {
                occupied.add(key);
                return object;
            }
            return {
                ...object,
                position: {
                    ...object.position,
                    z: object.position.z + 1,
                },
            };
        });
    }
};
exports.ThemeEngineService = ThemeEngineService;
exports.ThemeEngineService = ThemeEngineService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [themes_service_1.ThemesService])
], ThemeEngineService);
//# sourceMappingURL=theme-engine.service.js.map