import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('kb_categories')
export class KbCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ length: 7, default: '#6366f1' })
  color: string;

  @Column({ default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('kb_articles')
export class KbArticle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 200 })
  titulo: string;

  @Column('text')
  contenido: string;

  @Column({ nullable: true })
  categoria_id: number;

  @Column({ length: 20, default: 'borrador' })
  estado: string;

  @Column({ nullable: true })
  autor: string;

  @Column({ default: 0 })
  vistas: number;

  @Column('simple-array', { nullable: true })
  tags: string[];

  @Column({ default: false })
  es_publico: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
