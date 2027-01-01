import { MigrationInterface, QueryRunner } from "typeorm";

export class Phase4IaModules1735700000000 implements MigrationInterface {
    name = 'Phase4IaModules1735700000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

        await queryRunner.query(`CREATE TABLE "mediciones_predictivas" (
            "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
            "empresa_id" uuid NOT NULL,
            "activo_id" uuid NOT NULL,
            "tipo" character varying(100) NOT NULL,
            "parametro" character varying(200),
            "valor" numeric(15,4) NOT NULL,
            "unidad" character varying(50),
            "limite_inferior" numeric(15,4),
            "limite_superior" numeric(15,4),
            "fecha" TIMESTAMP NOT NULL DEFAULT now(),
            "fuente" character varying(200),
            "observaciones" text,
            "created_at" TIMESTAMP NOT NULL DEFAULT now(),
            CONSTRAINT "PK_mediciones_predictivas" PRIMARY KEY ("id")
        )`);

        await queryRunner.query(`ALTER TABLE "mediciones_predictivas"
            ADD CONSTRAINT "FK_mediciones_predictivas_empresa"
            FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE`);

        await queryRunner.query(`ALTER TABLE "mediciones_predictivas"
            ADD CONSTRAINT "FK_mediciones_predictivas_activo"
            FOREIGN KEY ("activo_id") REFERENCES "activos_cmms"("id") ON DELETE CASCADE`);

        await queryRunner.query(`CREATE TABLE "alertas_predictivas" (
            "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
            "empresa_id" uuid NOT NULL,
            "activo_id" uuid NOT NULL,
            "tipo_alerta" character varying(100) NOT NULL,
            "estado" character varying(50) NOT NULL DEFAULT 'activa',
            "mensaje" character varying(500) NOT NULL,
            "valor_actual" numeric(15,4),
            "valor_limite" numeric(15,4),
            "dias_estimados_falla" integer,
            "severidad" character varying(50) NOT NULL DEFAULT 'media',
            "created_at" TIMESTAMP NOT NULL DEFAULT now(),
            CONSTRAINT "PK_alertas_predictivas" PRIMARY KEY ("id")
        )`);

        await queryRunner.query(`ALTER TABLE "alertas_predictivas"
            ADD CONSTRAINT "FK_alertas_predictivas_empresa"
            FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE`);

        await queryRunner.query(`ALTER TABLE "alertas_predictivas"
            ADD CONSTRAINT "FK_alertas_predictivas_activo"
            FOREIGN KEY ("activo_id") REFERENCES "activos_cmms"("id") ON DELETE CASCADE`);

        await queryRunner.query(`CREATE TABLE "analisis_amef" (
            "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
            "empresa_id" uuid NOT NULL,
            "activo_id" uuid NOT NULL,
            "nombre" character varying(200) NOT NULL,
            "descripcion" text,
            "estado" character varying(50) NOT NULL DEFAULT 'borrador',
            "responsable" character varying(200),
            "fecha_revision" date,
            "created_at" TIMESTAMP NOT NULL DEFAULT now(),
            "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
            CONSTRAINT "PK_analisis_amef" PRIMARY KEY ("id")
        )`);

        await queryRunner.query(`ALTER TABLE "analisis_amef"
            ADD CONSTRAINT "FK_analisis_amef_empresa"
            FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE`);

        await queryRunner.query(`ALTER TABLE "analisis_amef"
            ADD CONSTRAINT "FK_analisis_amef_activo"
            FOREIGN KEY ("activo_id") REFERENCES "activos_cmms"("id") ON DELETE CASCADE`);

        await queryRunner.query(`CREATE TABLE "modos_falla_amef" (
            "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
            "empresa_id" uuid NOT NULL,
            "analisis_id" uuid NOT NULL,
            "componente" character varying(200) NOT NULL,
            "funcion" character varying(200) NOT NULL,
            "modo_falla" character varying(300) NOT NULL,
            "efecto" character varying(500) NOT NULL,
            "causa" character varying(500),
            "severidad" integer NOT NULL DEFAULT 5,
            "ocurrencia" integer NOT NULL DEFAULT 5,
            "deteccion" integer NOT NULL DEFAULT 5,
            "rpn" integer NOT NULL DEFAULT 125,
            "accion_recomendada" text,
            "responsable_accion" character varying(200),
            "fecha_limite" date,
            "estado_accion" character varying(50) NOT NULL DEFAULT 'pendiente',
            "severidad_post" integer,
            "ocurrencia_post" integer,
            "deteccion_post" integer,
            "rpn_post" integer,
            "created_at" TIMESTAMP NOT NULL DEFAULT now(),
            "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
            CONSTRAINT "PK_modos_falla_amef" PRIMARY KEY ("id")
        )`);

        await queryRunner.query(`ALTER TABLE "modos_falla_amef"
            ADD CONSTRAINT "FK_modos_falla_amef_empresa"
            FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE`);

        await queryRunner.query(`ALTER TABLE "modos_falla_amef"
            ADD CONSTRAINT "FK_modos_falla_amef_analisis"
            FOREIGN KEY ("analisis_id") REFERENCES "analisis_amef"("id") ON DELETE CASCADE`);

        await queryRunner.query(`CREATE INDEX "IDX_mediciones_predictivas_empresa" ON "mediciones_predictivas" ("empresa_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_mediciones_predictivas_activo" ON "mediciones_predictivas" ("activo_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_alertas_predictivas_empresa" ON "alertas_predictivas" ("empresa_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_alertas_predictivas_activo" ON "alertas_predictivas" ("activo_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_analisis_amef_empresa" ON "analisis_amef" ("empresa_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_analisis_amef_activo" ON "analisis_amef" ("activo_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_modos_falla_amef_empresa" ON "modos_falla_amef" ("empresa_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_modos_falla_amef_analisis" ON "modos_falla_amef" ("analisis_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_modos_falla_amef_analisis"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_modos_falla_amef_empresa"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_analisis_amef_activo"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_analisis_amef_empresa"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_alertas_predictivas_activo"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_alertas_predictivas_empresa"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_mediciones_predictivas_activo"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_mediciones_predictivas_empresa"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "modos_falla_amef"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "analisis_amef"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "alertas_predictivas"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "mediciones_predictivas"`);
    }
}
