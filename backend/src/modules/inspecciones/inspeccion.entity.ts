import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('inspecciones_360')
export class Inspeccion360 {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20, unique: true })
  consecutivo: string;

  @Column('uuid')
  activo_id: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_inspeccion: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  horas_equipo: number;

  @Column({ length: 200, nullable: true })
  inspector: string;

  @Column({ length: 20, default: 'borrador' })
  estado: string;

  @Column({ length: 50, nullable: true })
  estado_general: string;

  @Column({ type: 'text', nullable: true })
  observaciones_generales: string;

  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  calificacion_global: number;

  @Column('uuid', { nullable: true })
  cotizacion_id: string;

  @Column('uuid', { nullable: true })
  ot_id: string;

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

  @OneToMany(() => DetalleInspeccion360, (d) => d.inspeccion, { cascade: true })
  detalles: DetalleInspeccion360[];
}

@Entity('detalle_inspecciones_360')
export class DetalleInspeccion360 {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  inspeccion_id: string;

  @Column({ length: 100 })
  categoria: string;

  @Column({ length: 300 })
  punto_inspeccion: string;

  @Column({ length: 20, default: 'na' })
  estado: string;

  @Column({ type: 'text', nullable: true })
  observacion: string;

  @Column({ type: 'text', nullable: true })
  foto_url: string;

  @Column({ type: 'boolean', default: false })
  requiere_accion: boolean;

  @Column({ type: 'text', nullable: true })
  accion_recomendada: string;

  @Column({ type: 'integer', default: 0 })
  orden: number;

  @ManyToOne(() => Inspeccion360, (i) => i.detalles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'inspeccion_id' })
  inspeccion: Inspeccion360;
}
