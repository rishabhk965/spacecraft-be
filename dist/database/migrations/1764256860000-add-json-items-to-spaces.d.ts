import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class AddJsonItemsToSpaces1764256860000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
