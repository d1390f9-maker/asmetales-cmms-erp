import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('attachments')
export class Attachment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column({ length: 255 })
  nombre_original: string;

  @Column({ length: 255 })
  nombre_archivo: string;

  @Column({ length: 100 })
  mime_type: string;

  @Column()
  tamano: number;

  @Column({ length: 500 })
  ruta: string;

  @Column({ nullable: true, length: 200 })
  subido_por: string;

  @CreateDateColumn()
  created_at: Date;
}
