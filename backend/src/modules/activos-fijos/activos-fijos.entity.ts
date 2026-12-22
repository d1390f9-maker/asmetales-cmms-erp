import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('activos_fijos')
export class ActivoFijo {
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

  @Column({ default: 'maquinaria' })
  categoria: string; // maquinaria, vehiculo, equipo_computo, muebles, edificio, terreno

  @Column({ nullable: true })
  marca: string;

  @Column({ nullable: true })
  modelo: string;

  @Column({ nullable: true })
  serie: string;

  @Column({ nullable: true })
  ubicacion: string;

  @Column({ nullable: true })
  responsable: string;

  @Column({ type: 'date' })
  fecha_adquisicion: string;

  @Column({ type: 'date', nullable: true })
  fecha_inicio_depreciacion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_adquisicion: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  valor_residual: number;

  @Column({ default: 60 })
  vida_util_meses: number;

  @Column({ default: 'linea_recta' })
  metodo_depreciacion: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  depreciacion_acumulada: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  valor_en_libros: number;

  @Column({ nullable: true })
  cuenta_activo: string; // PUC code e.g. 1520

  @Column({ nullable: true })
  cuenta_depreciacion: string; // PUC code e.g. 1592

  @Column({ nullable: true })
  cuenta_gasto: string; // PUC code e.g. 5160

  @Column({ default: 'activo' })
  estado: string; // activo, baja, vendido

  @Column({ type: 'date', nullable: true })
  fecha_baja: string;

  @Column({ nullable: true })
  motivo_baja: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

@Entity('depreciaciones')
export class Depreciacion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  empresa_id: string;

  @Column()
  activo_fijo_id: string;

  @Column()
  anio: number;

  @Column()
  mes: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_depreciacion: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  depreciacion_acumulada: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor_en_libros: number;

  @Column({ default: false })
  contabilizado: boolean;

  @CreateDateColumn()
  created_at: Date;
}
