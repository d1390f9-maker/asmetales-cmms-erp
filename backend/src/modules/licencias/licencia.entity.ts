import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('planes')
export class Plan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50, unique: true })
  clave: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  precio_licencia: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  precio_implementacion: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  precio_suscripcion_mensual: number;

  @Column({ type: 'jsonb', default: [] })
  modulos_incluidos: string[];

  @Column({ type: 'int', default: -1 })
  max_usuarios: number;

  @Column({ type: 'int', default: -1 })
  max_activos: number;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Suscripcion, (s) => s.plan)
  suscripciones: Suscripcion[];
}

@Entity('suscripciones')
export class Suscripcion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  empresa_id: string;

  @Column({ type: 'uuid' })
  plan_id: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'activa',
  })
  estado: string;

  @Column({ type: 'date' })
  fecha_inicio: Date;

  @Column({ type: 'date', nullable: true })
  fecha_fin: Date;

  @Column({ type: 'date', nullable: true })
  fecha_proximo_pago: Date;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  monto_mensual: number;

  @Column({ type: 'jsonb', default: [] })
  modulos_adicionales: string[];

  @Column({ length: 20, nullable: true })
  tamano_clave: string;

  @Column({ default: false })
  licencia_perpetua: boolean;

  @Column({ type: 'date', nullable: true })
  gracia_hasta: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Plan)
  @JoinColumn({ name: 'plan_id' })
  plan: Plan;
}

@Entity('modulos_catalogo')
export class ModuloCatalogo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50, unique: true })
  clave: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 20, default: 'cmms' })
  categoria: string;

  @Column({ length: 20, nullable: true })
  grupo: string;

  @Column({ length: 50, nullable: true })
  icono: string;

  @Column({ length: 200, nullable: true })
  ruta_frontend: string;

  @Column({ type: 'jsonb', default: [] })
  depende_de: string[];

  @Column({ default: false })
  es_admin: boolean;

  @Column({ length: 10, default: 'ga' })
  estado: string;

  @Column({ length: 10, nullable: true })
  pais_requerido: string;

  @Column({ type: 'jsonb', nullable: true })
  nombre_i18n: Record<string, string>;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('audit_log')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', nullable: true })
  empresa_id: string;

  @Column({ type: 'uuid', nullable: true })
  usuario_id: string;

  @Column({ length: 50 })
  accion: string;

  @Column({ length: 100 })
  entidad: string;

  @Column({ type: 'uuid', nullable: true })
  entidad_id: string;

  @Column({ type: 'jsonb', nullable: true })
  datos_anteriores: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  datos_nuevos: Record<string, any>;

  @Column({ length: 50, nullable: true })
  ip: string;

  @Column({ type: 'text', nullable: true })
  user_agent: string;

  @CreateDateColumn()
  created_at: Date;
}
