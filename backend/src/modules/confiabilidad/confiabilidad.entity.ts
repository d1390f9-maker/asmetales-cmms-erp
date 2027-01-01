import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';

@Entity('analisis_amef')
export class AnalisisAMEF {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 50, default: 'borrador' })
  estado: string;

  @Column({ length: 200, nullable: true })
  responsable: string;

  @Column({ type: 'date', nullable: true })
  fecha_revision: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;
}

@Entity('modos_falla_amef')
export class ModoFallaAMEF {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  analisis_id: string;

  @Column({ length: 200 })
  componente: string;

  @Column({ length: 200 })
  funcion: string;

  @Column({ length: 300 })
  modo_falla: string;

  @Column({ length: 500 })
  efecto: string;

  @Column({ length: 500, nullable: true })
  causa: string;

  @Column({ type: 'integer', default: 5 })
  severidad: number;

  @Column({ type: 'integer', default: 5 })
  ocurrencia: number;

  @Column({ type: 'integer', default: 5 })
  deteccion: number;

  @Column({ type: 'integer', default: 125, name: 'rpn' })
  rpn: number;

  @Column({ type: 'text', nullable: true })
  accion_recomendada: string;

  @Column({ length: 200, nullable: true })
  responsable_accion: string;

  @Column({ type: 'date', nullable: true })
  fecha_limite: Date;

  @Column({ length: 50, default: 'pendiente' })
  estado_accion: string;

  @Column({ type: 'integer', nullable: true })
  severidad_post: number;

  @Column({ type: 'integer', nullable: true })
  ocurrencia_post: number;

  @Column({ type: 'integer', nullable: true })
  deteccion_post: number;

  @Column({ type: 'integer', nullable: true, name: 'rpn_post' })
  rpn_post: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => AnalisisAMEF, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'analisis_id' })
  analisis: AnalisisAMEF;
}
