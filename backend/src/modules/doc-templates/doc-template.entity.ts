import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('doc_templates')
export class DocTemplate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ length: 50 })
  modulo: string;

  @Column('text')
  contenido_html: string;

  @Column('jsonb', { nullable: true })
  variables: Array<{ key: string; label: string; default_value?: string }>;

  @Column({ default: true })
  activo: boolean;

  @Column({ default: false })
  es_default: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
