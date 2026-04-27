import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class CreateThemesAndLinkSpaces1764253260000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
    private themeIdByKey;
}
