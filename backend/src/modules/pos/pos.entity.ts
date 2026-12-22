import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';

@Entity('ventas_pos')
export class VentaPOS {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  consecutivo: string;

  @Column({ type: 'timestamp' })
  fecha: Date;

  @Column({ nullable: true })
  cliente_id: string;

  @Column({ nullable: true })
  cliente_nombre: string;

  @Column({ nullable: true })
  cliente_documento: string;

  @Column({ default: 'contado' })
  forma_pago: string; // contado, tarjeta, transferencia, mixto

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  descuento: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  total: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  recibido: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  cambio: number;

  @Column({ default: 'completada' })
  estado: string; // completada, anulada

  @Column({ nullable: true })
  cajero: string;

  @Column({ nullable: true })
  observaciones: string;

  @OneToMany(() => DetallePOS, d => d.venta_pos_id)
  detalles: DetallePOS[];

  @CreateDateColumn()
  created_at: Date;
}

@Entity('detalle_pos')
export class DetallePOS {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  venta_pos_id: string;

  @Column({ nullable: true })
  producto_id: string;

  @Column()
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  precio_unitario: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  descuento: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  subtotal: number;
}
