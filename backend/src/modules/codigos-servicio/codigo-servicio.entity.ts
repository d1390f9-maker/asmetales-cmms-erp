import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('codigos_servicio')
export class CodigoServicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  codigo: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ length: 50 })
  categoria: string; // preventivo, correctivo, inspeccion, instalacion, calibracion, overhaul

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ default: true })
  aplica_cmms: boolean;

  @Column({ default: true })
  aplica_erp: boolean;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
