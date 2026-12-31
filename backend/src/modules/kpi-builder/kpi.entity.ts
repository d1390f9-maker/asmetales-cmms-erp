import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('kpi_definitions')
export class KpiDefinition {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ length: 50 })
  modulo: string;

  @Column({ length: 50 })
  metrica: string;

  @Column({ length: 20 })
  agregacion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  meta: number;

  @Column({ length: 10, default: '#3b82f6' })
  color: string;

  @Column({ length: 20, default: 'unidad' })
  unidad: string;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('kpi_snapshots')
export class KpiSnapshot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  kpi_id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor: number;

  @Column({ length: 20 })
  periodo: string;

  @CreateDateColumn()
  created_at: Date;
}
