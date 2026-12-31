import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('scheduled_reports')
export class ScheduledReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  usuario_id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50 })
  modulo: string;

  @Column({ length: 20 })
  formato: string;

  @Column({ type: 'jsonb', nullable: true })
  filtros: Record<string, any>;

  @Column({ length: 20 })
  frecuencia: string;

  @Column({ nullable: true, length: 200 })
  email_destino: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ nullable: true })
  ultima_ejecucion: Date;

  @Column({ nullable: true })
  proxima_ejecucion: Date;

  @Column({ default: 0 })
  ejecuciones_totales: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
