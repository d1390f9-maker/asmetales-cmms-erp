import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('ordenes_servicio')
export class OrdenServicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  consecutivo: string; // OS-CLIENTE-XXXX

  @Column({ nullable: true })
  cliente_id: string;

  @Column({ nullable: true })
  cliente_nombre: string;

  @Column({ nullable: true })
  activo_id: string;

  @Column({ nullable: true })
  activo_nombre: string;

  @Column({ default: 'mantenimiento' })
  tipo_servicio: string; // mantenimiento, reparacion, inspeccion, instalacion

  @Column({ nullable: true })
  codigo_servicio: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ type: 'date' })
  fecha_inicio: string;

  @Column({ type: 'date', nullable: true })
  fecha_fin: string;

  @Column({ nullable: true })
  ubicacion: string;

  @Column({ default: 'programada' })
  estado: string; // programada, en_ejecucion, completada, facturada, cancelada

  @Column({ default: 'normal' })
  prioridad: string; // baja, normal, alta, urgente

  @Column({ nullable: true })
  responsable: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  horas_estimadas: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  horas_reales: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_repuestos: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_mano_obra: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_viaticos: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_total: number;

  @Column({ nullable: true })
  factura_id: string;

  @Column({ nullable: true })
  observaciones: string;

  @Column({ default: false })
  requiere_hospedaje: boolean;

  @Column({ type: 'int', default: 0 })
  dias_hospedaje: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_hospedaje: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_transporte: number;

  @Column({ length: 200, nullable: true })
  hotel_nombre: string;

  @Column({ length: 300, nullable: true })
  hotel_direccion: string;

  @Column({ type: 'int', default: 1 })
  num_tecnicos: number;

  @Column({ default: false })
  servicio_todo_costo: boolean;

  @Column('uuid', { nullable: true })
  codigo_servicio_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('horas_servicio')
export class HoraServicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  orden_servicio_id: string;

  @Column()
  tecnico_nombre: string;

  @Column({ nullable: true })
  tecnico_id: string;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  horas: number;

  @Column({ nullable: true })
  tipo_hora: string; // normal, extra_diurna, extra_nocturna, dominical

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  valor_hora: number;

  @Column({ nullable: true })
  actividad: string;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('repuestos_servicio')
export class RepuestoServicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  orden_servicio_id: string;

  @Column({ nullable: true })
  producto_id: string;

  @Column()
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  costo_unitario: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  subtotal: number;

  @CreateDateColumn()
  created_at: Date;
}
