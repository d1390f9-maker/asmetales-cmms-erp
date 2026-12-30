import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('flujos_aprobacion')
@Index(['empresa_id', 'entidad'], { unique: true })
export class FlujoAprobacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ type: 'jsonb', default: [] })
  pasos: FlujoAprobacionPaso[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

export interface FlujoAprobacionPaso {
  orden: number;
  nombre: string;
  tipo: 'rol' | 'usuario' | 'monto';
  ref_id?: string;
  monto_minimo?: number;
}

@Entity('solicitudes_aprobacion')
export class SolicitudAprobacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column({ type: 'uuid' })
  entidad_id: string;

  @Column({ type: 'uuid' })
  solicitante_id: string;

  @Column({ type: 'int', default: 0 })
  paso_actual: number;

  @Column({ length: 20, default: 'pendiente' })
  estado: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  monto: number;

  @Column({ type: 'jsonb', default: [] })
  historial: AprobacionHistorial[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

export interface AprobacionHistorial {
  paso: number;
  aprobador_id: string;
  accion: 'aprobado' | 'rechazado';
  comentario?: string;
  fecha: string;
}
