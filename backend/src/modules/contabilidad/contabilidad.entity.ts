import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('plan_cuentas')
export class CuentaContable {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  codigo: string;

  @Column({ length: 300 })
  nombre: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ length: 50 })
  naturaleza: string;

  @Column({ length: 50, nullable: true })
  grupo_niif: string;

  @Column('uuid', { nullable: true })
  cuenta_padre_id: string;

  @Column({ type: 'integer', default: 1 })
  nivel: number;

  @Column({ default: true })
  permite_movimiento: boolean;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => CuentaContable, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cuenta_padre_id' })
  cuenta_padre: CuentaContable;
}

@Entity('asientos_contables')
export class AsientoContable {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ type: 'integer' })
  numero: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ length: 50 })
  tipo: string;

  @Column({ length: 500 })
  descripcion: string;

  @Column({ length: 50, default: 'borrador' })
  estado: string;

  @Column({ length: 100, nullable: true })
  referencia: string;

  @Column('uuid', { nullable: true })
  usuario_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('movimientos_contables')
export class MovimientoContable {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  asiento_id: string;

  @Column('uuid')
  cuenta_id: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  debito: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  credito: number;

  @Column({ length: 300, nullable: true })
  descripcion: string;

  @Column('uuid', { nullable: true })
  tercero_id: string;

  @Column({ length: 50, nullable: true })
  centro_costo: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => AsientoContable, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'asiento_id' })
  asiento: AsientoContable;

  @ManyToOne(() => CuentaContable, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'cuenta_id' })
  cuenta: CuentaContable;
}
