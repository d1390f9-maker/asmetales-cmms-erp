import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('documentos_tecnicos')
export class DocumentoTecnico {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 50 })
  tipo: string; // manual, catalogo_partes, instructivo, video, ficha_tecnica, procedimiento

  @Column({ length: 100, nullable: true })
  modelo_equipo: string;

  @Column({ length: 100, nullable: true })
  marca: string;

  @Column({ length: 100, nullable: true })
  categoria: string; // mecanica, electrica, hidraulica, neumatica, general

  @Column({ length: 500, nullable: true })
  url_archivo: string;

  @Column({ length: 100, nullable: true })
  nombre_archivo: string;

  @Column({ length: 20, nullable: true })
  formato: string; // pdf, xlsx, docx, mp4, jpg

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  tamano_mb: number;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column({ default: true })
  activo: boolean;

  @Column({ nullable: true })
  activo_id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
