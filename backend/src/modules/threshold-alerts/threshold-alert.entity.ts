import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('threshold_alerts')
export class ThresholdAlert {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50 })
  metrica: string;

  @Column({ length: 20 })
  operador: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_umbral: number;

  @Column({ length: 20, default: 'media' })
  severidad: string;

  @Column('simple-array', { nullable: true })
  notificar_a: string[];

  @Column({ default: true })
  activa: boolean;

  @Column({ default: 0 })
  veces_disparada: number;

  @Column({ nullable: true })
  ultima_vez: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('threshold_alert_history')
export class ThresholdAlertHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  alert_id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_actual: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_umbral: number;

  @Column({ nullable: true })
  detalle: string;

  @CreateDateColumn()
  created_at: Date;
}
