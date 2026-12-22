import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('proyectos')
export class Proyecto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  codigo: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  cliente_id: string;

  @Column({ nullable: true })
  cliente_nombre: string;

  @Column({ type: 'date' })
  fecha_inicio: string;

  @Column({ type: 'date', nullable: true })
  fecha_fin_estimada: string;

  @Column({ type: 'date', nullable: true })
  fecha_fin_real: string;

  @Column({ default: 'planificacion' })
  estado: string; // planificacion, en_curso, pausado, completado, cancelado

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  presupuesto: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  costo_real: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  avance: number; // 0-100

  @Column({ nullable: true })
  responsable: string;

  @Column({ nullable: true })
  observaciones: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('tareas_proyecto')
export class TareaProyecto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  proyecto_id: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  responsable: string;

  @Column({ type: 'date', nullable: true })
  fecha_inicio: string;

  @Column({ type: 'date', nullable: true })
  fecha_fin: string;

  @Column({ default: 'pendiente' })
  estado: string; // pendiente, en_curso, completada

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  avance: number;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @CreateDateColumn()
  created_at: Date;
}
