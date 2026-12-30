import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
} from 'typeorm';

@Entity('feature_flags')
@Unique(['clave', 'empresa_id'])
export class FeatureFlag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  clave: string;

  @Column({ type: 'uuid', nullable: true })
  empresa_id?: string;

  @Column({ default: false })
  activo: boolean;

  @Column({ type: 'timestamp', nullable: true })
  desde?: Date;

  @Column({ type: 'timestamp', nullable: true })
  hasta?: Date;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;
}
