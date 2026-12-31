import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('form_definitions')
export class FormDefinition {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ length: 50 })
  modulo: string;

  @Column('jsonb')
  campos: Array<{
    key: string;
    label: string;
    tipo: string;
    requerido: boolean;
    opciones?: string[];
    placeholder?: string;
    default_value?: any;
    orden: number;
  }>;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('form_submissions')
export class FormSubmission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  form_id: number;

  @Column('jsonb')
  datos: Record<string, any>;

  @Column({ nullable: true })
  entidad_tipo: string;

  @Column({ nullable: true })
  entidad_id: number;

  @Column({ nullable: true })
  enviado_por: string;

  @CreateDateColumn()
  created_at: Date;
}
