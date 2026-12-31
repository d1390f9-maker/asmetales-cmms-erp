import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('cost_centers')
export class CostCenter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20 })
  codigo: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 255 })
  descripcion: string;

  @Column({ nullable: true })
  padre_id: number;

  @Column({ nullable: true })
  responsable_id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  presupuesto: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  ejecutado: number;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('cost_allocations')
export class CostAllocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  centro_costo_id: number;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monto: number;

  @Column({ nullable: true, length: 255 })
  concepto: string;

  @Column({ type: 'date' })
  fecha: string;

  @CreateDateColumn()
  created_at: Date;
}
