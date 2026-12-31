import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('bulk_operations')
export class BulkOperation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column({ length: 30 })
  accion: string;

  @Column('jsonb')
  ids: number[];

  @Column('jsonb', { nullable: true })
  parametros: Record<string, any>;

  @Column({ default: 0 })
  total: number;

  @Column({ default: 0 })
  exitosos: number;

  @Column({ default: 0 })
  fallidos: number;

  @Column({ length: 20, default: 'completado' })
  estado: string;

  @Column({ nullable: true })
  ejecutado_por: string;

  @CreateDateColumn()
  created_at: Date;
}
