import { MigrationInterface, QueryRunner } from 'typeorm';
import { DEFAULT_THEME_SEEDS, LEGACY_THEME_KEY_MAP } from '../../modules/themes/default-themes';

export class CreateThemesAndLinkSpaces1764253260000 implements MigrationInterface {
  name = 'CreateThemesAndLinkSpaces1764253260000';

  public async up(queryRunner: QueryRunner): Promise<void> {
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

    for (const theme of DEFAULT_THEME_SEEDS) {
      await queryRunner.query(
        `
          INSERT INTO "themes" ("id", "key", "name", "focus", "keyElements", "designSpecs")
          VALUES ($1, $2, $3, $4, $5, $6::jsonb)
          ON CONFLICT ("key") DO UPDATE SET
            "name" = EXCLUDED."name",
            "focus" = EXCLUDED."focus",
            "keyElements" = EXCLUDED."keyElements",
            "designSpecs" = EXCLUDED."designSpecs",
            "updatedAt" = now()
        `,
        [theme.id, theme.key, theme.name, theme.focus, theme.keyElements, JSON.stringify(theme.designSpecs)],
      );
    }

    await queryRunner.query(`ALTER TABLE "spaces" ADD COLUMN IF NOT EXISTS "themeId" uuid`);

    const fallbackThemeId = this.themeIdByKey('cozy-nook');
    await queryRunner.query(`UPDATE "spaces" SET "themeId" = $1 WHERE "themeId" IS NULL`, [fallbackThemeId]);

    for (const [legacyKey, nextKey] of Object.entries(LEGACY_THEME_KEY_MAP)) {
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

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "spaces" DROP CONSTRAINT IF EXISTS "FK_spaces_themeId_themes_id"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_spaces_themeId"`);
    await queryRunner.query(`ALTER TABLE "spaces" DROP COLUMN IF EXISTS "themeId"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_themes_key"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "themes"`);
  }

  private themeIdByKey(key: string): string {
    const theme = DEFAULT_THEME_SEEDS.find((candidate) => candidate.key === key);
    if (!theme) {
      throw new Error(`Missing default theme seed for key ${key}`);
    }
    return theme.id;
  }
}
