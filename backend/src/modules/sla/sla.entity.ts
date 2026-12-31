import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('sla_definitions')
export class SlaDefinition {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 50 })
  tipo_servicio: string;

  @Column({ nullable: true })
  cliente_id: number;

  @Column()
  tiempo_respuesta_horas: number;

  @Column()
  tiempo_resolucion_horas: number;

  @Column({ length: 20, default: 'activo' })
  estado: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 95 })
  objetivo_cumplimiento: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('sla_incidents')
export class SlaIncident {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  sla_id: number;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column({ type: 'timestamp' })
  inicio: Date;

  @Column({ type: 'timestamp', nullable: true })
  primera_respuesta: Date;

  @Column({ type: 'timestamp', nullable: true })
  resolucion: Date;

  @Column({ default: false })
  respuesta_en_sla: boolean;

  @Column({ default: false })
  resolucion_en_sla: boolean;

  @CreateDateColumn()
  created_at: Date;
}
