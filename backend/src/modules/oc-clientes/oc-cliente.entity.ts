import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('oc_clientes')
export class OcCliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  consecutivo: string;

  @Column('uuid')
  cliente_id: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'date', nullable: true })
  fecha_asignacion: Date;

  @Column({ length: 10, default: 'COP' })
  moneda: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  trm: number;

  @Column({ length: 100, nullable: true })
  cotizacion_ref: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  total: number;

  @Column({ length: 50, default: 'recibida' })
  estado: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 50, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Cliente, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;
}

@Entity('detalle_oc_clientes')
export class DetalleOcCliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  oc_cliente_id: string;

  @Column({ length: 300, default: '' })
  descripcion: string;

  @Column({ type: 'decimal', precision: 15, scale: 4, default: 1 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  precio_unitario: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ length: 10, default: 'COP' })
  moneda: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  trm: number;

  @Column({ length: 100, nullable: true })
  tipo_orden: string;

  @Column({ length: 50, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => OcCliente, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'oc_cliente_id' })
  oc_cliente: OcCliente;
}
