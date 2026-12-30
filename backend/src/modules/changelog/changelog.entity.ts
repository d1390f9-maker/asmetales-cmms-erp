import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('changelog')
export class ChangelogEntry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  version: string;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ length: 20, default: 'feature' })
  tipo: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ default: true })
  publicado: boolean;

  @CreateDateColumn()
  created_at: Date;
}
