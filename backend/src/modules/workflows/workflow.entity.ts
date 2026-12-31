import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('workflows')
export class Workflow {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ length: 50 })
  trigger_entidad: string;

  @Column({ length: 30 })
  trigger_evento: string;

  @Column('jsonb')
  condiciones: Array<{
    campo: string;
    operador: string;
    valor: any;
  }>;

  @Column('jsonb')
  acciones: Array<{
    tipo: string;
    parametros: Record<string, any>;
  }>;

  @Column({ default: true })
  activo: boolean;

  @Column({ default: 0 })
  ejecuciones: number;

  @Column({ nullable: true })
  ultima_ejecucion: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('workflow_logs')
export class WorkflowLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  workflow_id: number;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column({ length: 20 })
  resultado: string;

  @Column({ nullable: true })
  detalle: string;

  @CreateDateColumn()
  created_at: Date;
}
