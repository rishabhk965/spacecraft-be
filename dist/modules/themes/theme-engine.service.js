"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeEngineService = void 0;
const common_1 = require("@nestjs/common");
const theme_definitions_1 = require("./theme-definitions");
let ThemeEngineService = class ThemeEngineService {
    listThemes() {
        return theme_definitions_1.THEME_DEFINITIONS;
    }
    getTheme(key) {
        const theme = theme_definitions_1.THEME_DEFINITIONS.find((candidate) => candidate.key === key);
        if (!theme) {
            throw new common_1.BadRequestException(`Unknown theme '${key}'`);
        }
        return theme;
    }
    applyTheme(scene, themeKey) {
        const theme = this.getTheme(themeKey);
        const themedObjects = scene.objects.map((object, index) => this.applyObjectStyle(object, theme, index, scene.objects.length));
        return {
            ...scene,
            room: {
                ...scene.room,
                wallColor: theme.palette.wall,
                floorMaterial: theme.palette.floor,
            },
            objects: this.preventObviousOverlaps(themedObjects),
            theme: {
                activeThemeKey: theme.key,
                appliedAt: new Date().toISOString(),
            },
        };
    }
    applyObjectStyle(object, theme, index, total) {
        const spacingMultiplier = theme.layoutRules.spacing === 'airy' ? 1.25 : theme.layoutRules.spacing === 'compact' ? 0.85 : 1;
        const centerOffset = index - (total - 1) / 2;
        return {
            ...object,
            position: {
                ...object.position,
                x: Number((centerOffset * 1.4 * spacingMultiplier).toFixed(2)),
            },
            material: {
                ...object.material,
                color: object.category === 'rug' ? theme.palette.accent : theme.palette.primary,
                finish: object.category === 'lamp' ? 'metal' : object.material.finish,
            },
        };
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
    (0, common_1.Injectable)()
], ThemeEngineService);
//# sourceMappingURL=theme-engine.service.js.map