import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  codigo: string;

  @Column({ length: 300 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 50, default: 'repuesto' })
  tipo: string;

  @Column({ length: 100, nullable: true })
  categoria: string;

  @Column({ length: 50, nullable: true })
  unidad_medida: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  precio_unitario: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 19 })
  iva_pct: number;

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
