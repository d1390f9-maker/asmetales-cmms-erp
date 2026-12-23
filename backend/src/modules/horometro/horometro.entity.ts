import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('lecturas_horometro')
export class LecturaHorometro {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  horas_actuales: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  horas_anteriores: number;

  @Column({ type: 'timestamp' })
  fecha_lectura: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_anterior: Date;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  promedio_diario: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 200, nullable: true })
  registrado_por: string;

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
