import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('recaudos')
export class Recaudo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ type: 'integer' })
  numero: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column('uuid')
  cliente_id: string;

  @Column('uuid')
  factura_id: string;

  @Column({ type: 'decimal', precision: 18, scale: 2 })
  valor: number;

  @Column({ length: 50 })
  medio_pago: string;

  @Column({ length: 100, nullable: true })
  referencia_pago: string;

  @Column('uuid', { nullable: true })
  cuenta_bancaria_id: string;

  @Column({ length: 300, nullable: true })
  observaciones: string;

  @Column({ length: 50, default: 'aplicado' })
  estado: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('notas_credito')
export class NotaCredito {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  consecutivo: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column('uuid')
  factura_id: string;

  @Column('uuid')
  cliente_id: string;

  @Column({ length: 50 })
  motivo: string;

  @Column({ type: 'decimal', precision: 18, scale: 2 })
  valor: number;

  @Column({ length: 300, nullable: true })
  descripcion: string;

  @Column({ length: 50, nullable: true })
  cufe: string;

  @Column({ length: 50, default: 'emitida' })
  estado: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
