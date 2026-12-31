import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('calendar_events')
export class CalendarEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 200 })
  titulo: string;

  @Column({ nullable: true, length: 500 })
  descripcion: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ type: 'timestamptz' })
  inicio: Date;

  @Column({ type: 'timestamptz' })
  fin: Date;

  @Column({ default: false })
  todo_el_dia: boolean;

  @Column({ nullable: true, length: 50 })
  entidad_tipo: string;

  @Column({ nullable: true })
  entidad_id: number;

  @Column({ nullable: true })
  responsable_id: number;

  @Column({ length: 10, default: '#3b82f6' })
  color: string;

  @Column({ nullable: true, length: 50 })
  recurrencia: string;

  @Column({ default: false })
  completado: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
