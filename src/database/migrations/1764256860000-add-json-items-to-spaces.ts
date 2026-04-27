import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddJsonItemsToSpaces1764256860000 implements MigrationInterface {
  name = 'AddJsonItemsToSpaces1764256860000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "spaces" ADD COLUMN IF NOT EXISTS "items" jsonb NOT NULL DEFAULT '[]'::jsonb`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "spaces" DROP COLUMN IF EXISTS "items"`);
  }
}
