import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('ordenes_trabajo')
export class OrdenTrabajo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  consecutivo: string;

  @Column('uuid')
  activo_id: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ length: 50, default: 'correctivo' })
  tipo: string; // correctivo, preventivo

  @Column({ length: 50, nullable: true })
  subtipo: string; // inspeccion_visual, inspeccion_funcional, inspeccion_predictiva (when tipo=preventivo)

  @Column('uuid', { nullable: true })
  codigo_servicio_id: string;

  @Column({ length: 50, default: 'media' })
  prioridad: string;

  @Column({ length: 50, default: 'abierta' })
  estado: string;

  @Column({ length: 500 })
  descripcion: string;

  @Column({ type: 'text', nullable: true })
  diagnostico: string;

  @Column({ type: 'text', nullable: true })
  trabajos_realizados: string;

  @Column({ length: 200, nullable: true })
  solicitante: string;

  @Column({ length: 200, nullable: true })
  tecnico_responsable: string;

  @Column({ type: 'timestamp', nullable: true })
  fecha_programada: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_inicio: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_fin: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  horas_trabajo: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_mano_obra: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_repuestos: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_externo: number;

  @Column({ type: 'integer', nullable: true })
  horometro_apertura: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ type: 'jsonb', nullable: true })
  fotos: string[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;

  @ManyToOne(() => Cliente, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;
}

@Entity('ot_repuestos')
export class OtRepuesto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  ot_id: string;

  @Column('uuid', { nullable: true })
  producto_id: string;

  @Column({ length: 300 })
  descripcion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 1 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_unitario: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => OrdenTrabajo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ot_id' })
  orden_trabajo: OrdenTrabajo;
}
