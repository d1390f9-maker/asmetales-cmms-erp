import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';

@Entity('bom')
export class BOM {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  codigo: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  producto_terminado_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 1 })
  cantidad_producida: number;

  @Column({ nullable: true })
  unidad: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ nullable: true })
  version: string;

  @OneToMany(() => BOMDetalle, d => d.bom, { cascade: true })
  detalles: BOMDetalle[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('bom_detalle')
export class BOMDetalle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  bom_id: string;

  @Column()
  producto_id: string;

  @Column({ nullable: true })
  producto_nombre: string;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  cantidad: number;

  @Column({ nullable: true })
  unidad: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_unitario: number;

  @Column({ nullable: true })
  observaciones: string;

  @ManyToOne(() => BOM, b => b.detalles)
  @JoinColumn({ name: 'bom_id' })
  bom: BOM;
}

@Entity('ordenes_produccion')
export class OrdenProduccion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  consecutivo: string;

  @Column()
  bom_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cantidad: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'date', nullable: true })
  fecha_entrega: string;

  @Column({ default: 'pendiente' })
  estado: string; // pendiente, en_proceso, completada, cancelada

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_estimado: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_real: number;

  @Column({ nullable: true })
  observaciones: string;

  @Column({ nullable: true })
  responsable: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
