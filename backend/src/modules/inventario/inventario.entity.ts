import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Producto } from '../productos/producto.entity';

@Entity('inventario')
export class Inventario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  producto_id: string;

  @Column({ length: 100, default: 'Principal' })
  bodega: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  stock_minimo: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  stock_maximo: number;

  @Column({ length: 100, nullable: true })
  ubicacion: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Producto, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'producto_id' })
  producto: Producto;
}

@Entity('movimientos_inventario')
export class MovimientoInventario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  producto_id: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  costo_unitario: number;

  @Column({ length: 200, nullable: true })
  referencia: string;

  @Column('uuid', { nullable: true })
  referencia_id: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 200, nullable: true })
  usuario: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Producto, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'producto_id' })
  producto: Producto;
}
