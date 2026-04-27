"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddJsonItemsToSpaces1764256860000 = void 0;
class AddJsonItemsToSpaces1764256860000 {
    name = 'AddJsonItemsToSpaces1764256860000';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "spaces" ADD COLUMN IF NOT EXISTS "items" jsonb NOT NULL DEFAULT '[]'::jsonb`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "spaces" DROP COLUMN IF EXISTS "items"`);
    }
}
exports.AddJsonItemsToSpaces1764256860000 = AddJsonItemsToSpaces1764256860000;
//# sourceMappingURL=1764256860000-add-json-items-to-spaces.js.map