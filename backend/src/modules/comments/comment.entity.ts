import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column('text')
  contenido: string;

  @Column({ length: 200 })
  autor: string;

  @Column({ nullable: true })
  autor_id: number;

  @CreateDateColumn()
  created_at: Date;
}
