import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('cuentas_bancarias')
export class CuentaBancaria {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  banco: string;

  @Column({ length: 50 })
  tipo_cuenta: string;

  @Column({ length: 30 })
  numero_cuenta: string;

  @Column({ length: 200, nullable: true })
  titular: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  saldo: number;

  @Column('uuid', { nullable: true })
  cuenta_contable_id: string;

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

@Entity('movimientos_bancarios')
export class MovimientoBancario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  cuenta_bancaria_id: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ length: 50 })
  tipo: string;

  @Column({ length: 300 })
  descripcion: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  debito: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  credito: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  saldo: number;

  @Column({ length: 100, nullable: true })
  referencia: string;

  @Column('uuid', { nullable: true })
  tercero_id: string;

  @Column({ default: false })
  conciliado: boolean;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => CuentaBancaria, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cuenta_bancaria_id' })
  cuenta_bancaria: CuentaBancaria;
}
