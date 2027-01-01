import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';

@Entity('mediciones_predictivas')
export class MedicionPredictiva {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column({ length: 100 })
  tipo: string;

  @Column({ length: 200, nullable: true })
  parametro: string;

  @Column({ type: 'decimal', precision: 15, scale: 4 })
  valor: number;

  @Column({ length: 50, nullable: true })
  unidad: string;

  @Column({ type: 'decimal', precision: 15, scale: 4, nullable: true })
  limite_inferior: number;

  @Column({ type: 'decimal', precision: 15, scale: 4, nullable: true })
  limite_superior: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ length: 200, nullable: true })
  fuente: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;
}

@Entity('alertas_predictivas')
export class AlertaPredictiva {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column({ length: 100 })
  tipo_alerta: string;

  @Column({ length: 50, default: 'activa' })
  estado: string;

  @Column({ length: 500 })
  mensaje: string;

  @Column({ type: 'decimal', precision: 15, scale: 4, nullable: true })
  valor_actual: number;

  @Column({ type: 'decimal', precision: 15, scale: 4, nullable: true })
  valor_limite: number;

  @Column({ type: 'integer', nullable: true })
  dias_estimados_falla: number;

  @Column({ length: 50, default: 'media' })
  severidad: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;
}
