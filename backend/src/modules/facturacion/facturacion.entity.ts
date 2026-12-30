import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Proveedor } from '../proveedores/proveedor.entity';

@Entity('facturas')
export class Factura {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  consecutivo: string;

  @Column({ length: 20, nullable: true })
  prefijo: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'date' })
  fecha_vencimiento: Date;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column('uuid', { nullable: true })
  proveedor_id: string;

  @Column({ length: 20, default: 'venta' })
  tipo_documento: string;

  @Column({ length: 300, nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  retefuente_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  retefuente: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  reteiva_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  reteiva: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  reteica_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  reteica: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  total: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  saldo: number;

  @Column({ length: 50, default: 'pendiente' })
  estado: string;

  @Column({ length: 20, nullable: true })
  forma_pago: string;

  @Column({ type: 'integer', default: 30 })
  dias_credito: number;

  @Column({ length: 100, nullable: true })
  cufe: string;

  @Column({ length: 50, nullable: true })
  estado_dian: string;

  @Column({ length: 5, default: 'COP' })
  moneda_codigo: string;

  @Column({ type: 'decimal', precision: 12, scale: 6, default: 1 })
  tasa_cambio: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  total_moneda_reporte: number;

  @Column('uuid', { nullable: true })
  cotizacion_origen_id: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Proveedor, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'proveedor_id' })
  proveedor: Proveedor;
}

@Entity('detalle_facturas')
export class DetalleFactura {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  factura_id: string;

  @Column('uuid', { nullable: true })
  producto_id: string;

  @Column({ length: 300 })
  descripcion: string;

  @Column({ type: 'decimal', precision: 15, scale: 4, default: 1 })
  cantidad: number;

  @Column({ length: 10, default: 'und' })
  unidad: string;

  @Column({ type: 'decimal', precision: 18, scale: 2 })
  precio_unitario: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  descuento_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  total: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Factura, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'factura_id' })
  factura: Factura;
}

@Entity('resoluciones_dian')
export class ResolucionDian {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  numero_resolucion: string;

  @Column({ type: 'date' })
  fecha_resolucion: Date;

  @Column({ length: 10, nullable: true })
  prefijo: string;

  @Column({ type: 'integer' })
  rango_desde: number;

  @Column({ type: 'integer' })
  rango_hasta: number;

  @Column({ type: 'integer', default: 0 })
  consecutivo_actual: number;

  @Column({ type: 'date' })
  fecha_vigencia: Date;

  @Column({ length: 50 })
  tipo_documento: string;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
