import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('registro_horas')
export class RegistroHoras {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100, nullable: true })
  empleado_ref: string;

  @Column({ length: 100, nullable: true })
  centro_costo_ref: string;

  @Column({ type: 'timestamp', nullable: true })
  fecha_hora_inicio: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_hora_final: Date;

  @Column({ type: 'boolean', default: false })
  hospedaje: boolean;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_trabajadas: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_nocturnas_tempranas: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_diurnas_tempranas: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_diurnas_tardias: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_nocturnas_tardias: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_trabajadas_festivo: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_nocturnas_tempranas_festivo: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_diurnas_tempranas_festivo: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_diurnas_tardias_festivo: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas_extras_nocturnas_tardias_festivo: number;

  @Column({ length: 100, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('compensatorios')
export class Compensatorio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100, nullable: true })
  empleado_ref: string;

  @Column({ length: 100, nullable: true })
  tipo: string;

  @Column({ type: 'timestamp', nullable: true })
  fecha_salida: Date;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  horas: number;

  @Column({ type: 'timestamp', nullable: true })
  fecha_regreso: Date;

  @Column({ type: 'boolean', default: false })
  aprobado: boolean;

  @Column({ length: 100, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('recargos_horas_extra')
export class RecargoHorasExtra {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 200 })
  concepto: string;

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  porcentaje: number;

  @Column({ type: 'date', nullable: true })
  fecha_aplicacion: Date;

  @Column({ length: 100, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('configuraciones_equipo')
export class ConfiguracionEquipo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 200, nullable: true })
  tipo: string;

  @Column({ length: 100, nullable: true })
  equipo_ref: string;

  @Column({ length: 100, nullable: true })
  cliente_ref: string;

  @Column({ length: 300, nullable: true })
  cliente_nombre: string;

  @Column({ length: 500, nullable: true })
  imagen: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ type: 'timestamp', nullable: true })
  fecha_registro: Date;

  @Column({ length: 100, nullable: true })
  cotizacion_ref: string;

  @Column({ type: 'text', nullable: true })
  detalles_cotizados: string;

  @Column({ type: 'text', nullable: true })
  cotizacion_actualizada: string;

  @Column({ length: 100, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
