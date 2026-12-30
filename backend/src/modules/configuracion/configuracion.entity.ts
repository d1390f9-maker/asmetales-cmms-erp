import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('config_claves')
export class ConfigClave {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100, unique: true })
  clave: string;

  @Column({ length: 20, default: 'string' })
  tipo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'jsonb', default: ['plataforma'] })
  capas_permitidas: string[];

  @Column({ default: false })
  bloqueable: boolean;

  @Column({ type: 'jsonb', nullable: true })
  default_valor: any;

  @Column({ type: 'jsonb', nullable: true })
  validacion: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('config_valores')
@Index(['clave', 'capa', 'ref_id'], { unique: true })
export class ConfigValor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  clave: string;

  @Column({ length: 30 })
  capa: string;

  @Column({ type: 'uuid', nullable: true })
  ref_id: string;

  @Column({ type: 'jsonb' })
  valor: any;

  @Column({ default: false })
  bloqueado: boolean;

  @Column({ type: 'uuid', nullable: true })
  actualizado_por?: string;

  @UpdateDateColumn()
  actualizado_en: Date;
}

@Entity('tamanos_empresa')
export class TamanoEmpresa {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 30, unique: true })
  clave: string;

  @Column({ length: 50 })
  nombre: string;

  @Column({ type: 'int', default: 0 })
  empleados_min: number;

  @Column({ type: 'int', default: 0 })
  empleados_max: number;

  @Column({ type: 'decimal', precision: 4, scale: 2, default: 1.0 })
  multiplicador: number;

  @Column({ type: 'int', default: 0 })
  orden: number;
}

@Entity('plantillas_sector')
export class PlantillaSector {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50, unique: true })
  clave: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'jsonb', default: [] })
  modulos_recomendados: string[];

  @Column({ type: 'jsonb', default: {} })
  config_defaults: Record<string, any>;

  @Column({ type: 'jsonb', default: [] })
  paises_comunes: string[];

  @Column({ length: 20, default: 'activo' })
  estado: string;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('plan_modulos')
@Index(['plan_clave', 'modulo_clave'], { unique: true })
export class PlanModulo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  plan_clave: string;

  @Column({ length: 50 })
  modulo_clave: string;
}

@Entity('suscripcion_extras')
export class SuscripcionExtra {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  suscripcion_id: string;

  @Column({ length: 50 })
  modulo_clave: string;

  @Column({ type: 'date' })
  desde: Date;

  @Column({ type: 'date', nullable: true })
  hasta: Date;

  @Column({ length: 20, default: 'compra' })
  origen: string;

  @CreateDateColumn()
  created_at: Date;
}
