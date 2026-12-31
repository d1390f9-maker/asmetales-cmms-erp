import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('activity_timeline')
export class ActivityTimeline {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column({ length: 20 })
  accion: string;

  @Column({ length: 200 })
  descripcion: string;

  @Column({ type: 'jsonb', nullable: true })
  cambios: Record<string, any>;

  @Column({ length: 200 })
  usuario: string;

  @Column({ nullable: true })
  usuario_id: number;

  @CreateDateColumn()
  created_at: Date;
}
