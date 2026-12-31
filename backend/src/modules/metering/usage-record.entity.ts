import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('usage_records')
export class UsageRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  metrica: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  valor: number;

  @Column({ length: 20, default: 'unidad' })
  unidad: string;

  @Column({ type: 'date' })
  periodo: string;

  @CreateDateColumn()
  created_at: Date;
}
