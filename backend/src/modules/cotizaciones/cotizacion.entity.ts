import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Proveedor } from '../proveedores/proveedor.entity';

@Entity('cotizaciones')
export class Cotizacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  consecutivo: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column('uuid', { nullable: true })
  proveedor_id: string;

  @Column({ length: 20, default: 'venta' })
  tipo_documento: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'date', nullable: true })
  vigencia: Date;

  @Column({ length: 50, default: 'borrador' })
  estado: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total: number;

  @Column({ length: 5, default: 'COP' })
  moneda_codigo: string;

  @Column({ type: 'decimal', precision: 12, scale: 6, default: 1 })
  tasa_cambio: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  total_moneda_reporte: number;

  @Column({ type: 'text', nullable: true })
  condiciones: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 200, nullable: true })
  vendedor: string;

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

  @ManyToOne(() => Proveedor, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'proveedor_id' })
  proveedor: Proveedor;
}

@Entity('detalle_cotizaciones')
export class DetalleCotizacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  cotizacion_id: string;

  @Column('uuid', { nullable: true })
  producto_id: string;

  @Column({ length: 300 })
  descripcion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 1 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  precio_unitario: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  subtotal: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Cotizacion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cotizacion_id' })
  cotizacion: Cotizacion;
}
