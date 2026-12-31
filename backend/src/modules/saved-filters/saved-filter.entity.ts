import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('saved_filters')
export class SavedFilter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  usuario_id: number;

  @Column({ length: 50 })
  modulo: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'jsonb' })
  filtros: Record<string, any>;

  @Column({ default: false })
  es_default: boolean;

  @Column({ default: false })
  compartido: boolean;

  @CreateDateColumn()
  created_at: Date;
}
