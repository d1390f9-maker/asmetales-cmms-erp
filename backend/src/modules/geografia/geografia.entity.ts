import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('paises')
export class Pais {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5, unique: true })
  codigo: string; // ISO 3166-1 alpha-2

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100 })
  nombre_local: string;

  @Column({ length: 5 })
  moneda_default: string; // ISO 4217

  @Column({ length: 10 })
  locale_default: string; // es-CO, es-MX, pt-BR

  @Column({ length: 50, nullable: true })
  sistema_fiscal: string; // DIAN, SAT, SRI, SUNAT...

  @Column({ length: 50, nullable: true })
  codigo_telefonico: string; // +57, +52

  @Column({ length: 10, nullable: true })
  formato_nit: string; // placeholder regex hint

  @Column({ type: 'jsonb', default: {} })
  config_fiscal: Record<string, any>;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('subdivisiones')
@Index(['pais_codigo', 'codigo'], { unique: true })
export class Subdivision {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5 })
  pais_codigo: string;

  @Column({ length: 10 })
  codigo: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50, default: 'departamento' })
  tipo: string; // departamento, estado, provincia, región

  @Column({ default: true })
  activo: boolean;
}

@Entity('ciudades')
@Index(['pais_codigo', 'subdivision_codigo', 'nombre'])
export class Ciudad {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5 })
  pais_codigo: string;

  @Column({ length: 10, nullable: true })
  subdivision_codigo: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 20, nullable: true })
  codigo_dane: string; // Colombia DANE code, Mexico INEGI, etc.

  @Column({ default: true })
  activo: boolean;
}

@Entity('monedas')
export class Moneda {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5, unique: true })
  codigo: string; // ISO 4217

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 5 })
  simbolo: string;

  @Column({ type: 'int', default: 2 })
  decimales: number;

  @Column({ default: true })
  activo: boolean;
}

@Entity('tasas_cambio')
@Index(['moneda_origen', 'moneda_destino', 'fecha'])
export class TasaCambio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5 })
  moneda_origen: string;

  @Column({ length: 5 })
  moneda_destino: string;

  @Column({ type: 'decimal', precision: 18, scale: 6 })
  tasa: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ length: 50, default: 'manual' })
  fuente: string; // manual, banco_republica, banxico, bce

  @CreateDateColumn()
  created_at: Date;
}

@Entity('entidades_legales')
@Index(['empresa_id', 'pais_codigo'], { unique: true })
export class EntidadLegal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 5 })
  pais_codigo: string;

  @Column({ length: 200 })
  razon_social: string;

  @Column({ length: 50 })
  documento_fiscal: string; // NIT, RFC, RUC, CNPJ

  @Column({ length: 50 })
  tipo_documento_fiscal: string; // NIT, RFC, RUC, CNPJ, RUT

  @Column({ length: 300, nullable: true })
  direccion: string;

  @Column({ length: 100, nullable: true })
  ciudad: string;

  @Column({ length: 10, nullable: true })
  subdivision_codigo: string;

  @Column({ length: 50, nullable: true })
  tipo_contribuyente: string;

  @Column({ length: 50, nullable: true })
  regimen_fiscal: string;

  @Column({ type: 'jsonb', default: {} })
  config_fiscal: Record<string, any>;

  @Column({ default: true })
  activa: boolean;

  @Column({ default: false })
  es_principal: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('paquetes_pais')
@Index(['pais_codigo', 'version'], { unique: true })
export class PaquetePais {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 5 })
  pais_codigo: string;

  @Column({ length: 20 })
  version: string; // e.g. "2026.1"

  @Column({ type: 'jsonb', default: {} })
  impuestos: Record<string, any>;

  @Column({ type: 'jsonb', default: {} })
  retenciones: Record<string, any>;

  @Column({ type: 'jsonb', default: {} })
  facturacion_electronica: Record<string, any>;

  @Column({ type: 'jsonb', default: [] })
  plan_cuentas_template: any[];

  @Column({ type: 'jsonb', default: {} })
  regulaciones: Record<string, any>;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;
}
