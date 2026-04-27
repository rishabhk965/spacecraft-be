"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateThemesAndLinkSpaces1764253260000 = void 0;
const default_themes_1 = require("../../modules/themes/default-themes");
class CreateThemesAndLinkSpaces1764253260000 {
    name = 'CreateThemesAndLinkSpaces1764253260000';
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "themes" (
        "id" uuid NOT NULL,
        "key" character varying(80) NOT NULL,
        "name" character varying(120) NOT NULL,
        "focus" text NOT NULL,
        "keyElements" text[] NOT NULL,
        "designSpecs" jsonb NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_themes_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_themes_key" UNIQUE ("key")
      )
    `);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_themes_key" ON "themes" ("key")`);
        for (const theme of default_themes_1.DEFAULT_THEME_SEEDS) {
            await queryRunner.query(`
          INSERT INTO "themes" ("id", "key", "name", "focus", "keyElements", "designSpecs")
          VALUES ($1, $2, $3, $4, $5, $6::jsonb)
          ON CONFLICT ("key") DO UPDATE SET
            "name" = EXCLUDED."name",
            "focus" = EXCLUDED."focus",
            "keyElements" = EXCLUDED."keyElements",
            "designSpecs" = EXCLUDED."designSpecs",
            "updatedAt" = now()
        `, [theme.id, theme.key, theme.name, theme.focus, theme.keyElements, JSON.stringify(theme.designSpecs)]);
        }
        await queryRunner.query(`ALTER TABLE "spaces" ADD COLUMN IF NOT EXISTS "themeId" uuid`);
        const fallbackThemeId = this.themeIdByKey('cozy-nook');
        await queryRunner.query(`UPDATE "spaces" SET "themeId" = $1 WHERE "themeId" IS NULL`, [fallbackThemeId]);
        for (const [legacyKey, nextKey] of Object.entries(default_themes_1.LEGACY_THEME_KEY_MAP)) {
            await queryRunner.query(`UPDATE "spaces" SET "themeId" = $1 WHERE "activeThemeKey" = $2`, [
                this.themeIdByKey(nextKey),
                legacyKey,
            ]);
        }
        await queryRunner.query(`ALTER TABLE "spaces" ALTER COLUMN "themeId" SET NOT NULL`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_spaces_themeId" ON "spaces" ("themeId")`);
        await queryRunner.query(`
      ALTER TABLE "spaces"
      ADD CONSTRAINT "FK_spaces_themeId_themes_id"
      FOREIGN KEY ("themeId") REFERENCES "themes"("id")
      ON DELETE RESTRICT ON UPDATE NO ACTION
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "spaces" DROP CONSTRAINT IF EXISTS "FK_spaces_themeId_themes_id"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_spaces_themeId"`);
        await queryRunner.query(`ALTER TABLE "spaces" DROP COLUMN IF EXISTS "themeId"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_themes_key"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "themes"`);
    }
    themeIdByKey(key) {
        const theme = default_themes_1.DEFAULT_THEME_SEEDS.find((candidate) => candidate.key === key);
        if (!theme) {
            throw new Error(`Missing default theme seed for key ${key}`);
        }
        return theme.id;
    }
}
exports.CreateThemesAndLinkSpaces1764253260000 = CreateThemesAndLinkSpaces1764253260000;
//# sourceMappingURL=1764253260000-create-themes-and-link-spaces.js.map