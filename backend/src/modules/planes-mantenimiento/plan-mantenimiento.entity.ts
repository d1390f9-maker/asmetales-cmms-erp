import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('planes_mantenimiento')
export class PlanMantenimiento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ length: 300 })
  nombre: string;

  @Column({ length: 50, default: 'preventivo' })
  tipo: string;

  @Column({ type: 'integer' })
  frecuencia_valor: number;

  @Column({ length: 20, default: 'dias' })
  frecuencia_unidad: string;

  @Column({ type: 'date', nullable: true })
  ultima_ejecucion: Date;

  @Column({ type: 'date', nullable: true })
  proxima_ejecucion: Date;

  @Column({ type: 'integer', nullable: true })
  frecuencia_horas: number;

  @Column({ type: 'integer', nullable: true })
  ultimo_horometro: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  costo_estimado: number;

  @Column({ type: 'text', nullable: true })
  procedimiento: string;

  @Column({ type: 'jsonb', nullable: true })
  actividades: Record<string, any>[];

  @Column({ length: 50, default: 'activo' })
  estado: string;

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
