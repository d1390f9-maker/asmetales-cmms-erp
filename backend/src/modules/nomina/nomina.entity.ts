import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  cedula: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ length: 50 })
  cargo: string;

  @Column({ length: 100, nullable: true })
  departamento: string;

  @Column({ type: 'date' })
  fecha_ingreso: Date;

  @Column({ type: 'date', nullable: true })
  fecha_retiro: Date;

  @Column({ length: 50, default: 'indefinido' })
  tipo_contrato: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  salario_base: number;

  @Column({ default: true })
  auxilio_transporte: boolean;

  @Column({ length: 50, nullable: true })
  eps: string;

  @Column({ length: 50, nullable: true })
  fondo_pension: string;

  @Column({ length: 50, nullable: true })
  arl: string;

  @Column({ length: 50, nullable: true })
  caja_compensacion: string;

  @Column({ length: 100, nullable: true })
  cuenta_bancaria: string;

  @Column({ length: 50, nullable: true })
  banco: string;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('nominas')
export class Nomina {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ type: 'integer' })
  anio: number;

  @Column({ type: 'integer' })
  mes: number;

  @Column({ type: 'integer', default: 1 })
  quincena: number;

  @Column({ type: 'date' })
  fecha_pago: Date;

  @Column({ length: 50, default: 'borrador' })
  estado: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_devengado: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_deducciones: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_neto: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('detalle_nomina')
export class DetalleNomina {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  nomina_id: string;

  @Column('uuid')
  empleado_id: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  salario_base: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  auxilio_transporte: number;

  @Column({ type: 'integer', default: 0 })
  dias_trabajados: number;

  @Column({ type: 'integer', default: 0 })
  horas_extras: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  valor_horas_extras: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  otros_devengados: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_devengado: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  salud_empleado: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  pension_empleado: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  retefuente: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  otros_descuentos: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total_deducciones: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  neto_pagar: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Nomina, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'nomina_id' })
  nomina: Nomina;

  @ManyToOne(() => Empleado, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empleado_id' })
  empleado: Empleado;
}
