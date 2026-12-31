import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('approval_chains')
export class ApprovalChain {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50 })
  modulo: string;

  @Column({ default: true })
  activo: boolean;

  @Column('jsonb')
  pasos: Array<{
    orden: number;
    tipo_aprobador: 'usuario' | 'rol' | 'jefe_directo';
    aprobador_id?: number;
    rol?: string;
    monto_minimo?: number;
    monto_maximo?: number;
    timeout_horas?: number;
    auto_aprobar_si_timeout?: boolean;
  }>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('approval_requests')
export class ApprovalRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  chain_id: number;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column()
  solicitante_id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  monto: number;

  @Column({ default: 1 })
  paso_actual: number;

  @Column({ length: 20, default: 'pendiente' })
  estado: string;

  @Column('jsonb', { default: '[]' })
  historial: Array<{
    paso: number;
    aprobador_id: number;
    accion: 'aprobado' | 'rechazado' | 'escalado';
    comentario?: string;
    fecha: string;
  }>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
