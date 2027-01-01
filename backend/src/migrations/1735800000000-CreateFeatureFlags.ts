import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateFeatureFlags1735800000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "feature_flags" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "clave" character varying(100) NOT NULL,
        "empresa_id" uuid,
        "activo" boolean NOT NULL DEFAULT false,
        "desde" TIMESTAMP,
        "hasta" TIMESTAMP,
        "metadata" jsonb NOT NULL DEFAULT '{}',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_feature_flags" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_feature_flags_clave_empresa" UNIQUE ("clave", "empresa_id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "feature_flags"`);
  }
}
