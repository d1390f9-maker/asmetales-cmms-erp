import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('custom_dashboards')
export class CustomDashboard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  usuario_id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ default: false })
  es_compartido: boolean;

  @Column({ default: false })
  es_default: boolean;

  @Column('jsonb', { default: '[]' })
  layout: Array<{
    widget_id: string;
    tipo: string;
    config: Record<string, any>;
    x: number;
    y: number;
    w: number;
    h: number;
  }>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
