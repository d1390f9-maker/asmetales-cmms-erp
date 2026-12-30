import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('ordenes_compra')
export class OrdenCompra {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  consecutivo: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column('uuid')
  proveedor_id: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  total: number;

  @Column({ length: 50, default: 'borrador' })
  estado: string;

  @Column({ type: 'date', nullable: true })
  fecha_entrega_esperada: Date;

  @Column({ length: 20, nullable: true })
  forma_pago: string;

  @Column({ type: 'integer', default: 30 })
  dias_credito: number;

  @Column({ length: 5, default: 'COP' })
  moneda_codigo: string;

  @Column({ type: 'decimal', precision: 12, scale: 6, default: 1 })
  tasa_cambio: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  total_moneda_reporte: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column('uuid', { nullable: true })
  aprobado_por: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('detalle_ordenes_compra')
export class DetalleOrdenCompra {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  orden_compra_id: string;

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

  @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 15, scale: 4, default: 0 })
  cantidad_recibida: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => OrdenCompra, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orden_compra_id' })
  orden_compra: OrdenCompra;
}
