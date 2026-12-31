import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid', { nullable: true })
  empresa_id: string;

  @Column({ length: 200 })
  titulo: string;

  @Column('text')
  contenido: string;

  @Column({ length: 20, default: 'info' })
  tipo: string;

  @Column({ length: 20, default: 'activo' })
  estado: string;

  @Column({ default: false })
  es_global: boolean;

  @Column({ nullable: true })
  expira: Date;

  @Column({ nullable: true })
  autor: string;

  @CreateDateColumn()
  created_at: Date;
}
