import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('widget_configs')
export class WidgetConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  usuario_id: number;

  @Column({ type: 'jsonb' })
  layout: Array<{
    widget_id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    visible: boolean;
  }>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
