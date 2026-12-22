import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('activos_cmms')
export class Activo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  codigo: string;

  @Column({ length: 300 })
  nombre: string;

  @Column({ length: 100, nullable: true })
  marca: string;

  @Column({ length: 100, nullable: true })
  modelo: string;

  @Column({ length: 100, nullable: true })
  serie: string;

  @Column({ length: 50, default: 'equipo_industrial' })
  tipo: string;

  @Column({ length: 100, nullable: true })
  categoria: string;

  @Column({ length: 100, nullable: true })
  ubicacion: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ length: 50, default: 'operativo' })
  estado: string;

  @Column({ type: 'integer', default: 0 })
  horometro: number;

  @Column({ type: 'integer', default: 0 })
  odometro: number;

  @Column({ type: 'date', nullable: true })
  fecha_instalacion: Date;

  @Column({ type: 'date', nullable: true })
  fecha_garantia: Date;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  valor_adquisicion: number;

  @Column({ type: 'integer', nullable: true })
  vida_util_horas: number;

  @Column({ length: 500, nullable: true })
  imagen_url: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ type: 'jsonb', nullable: true })
  especificaciones: Record<string, any>;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Cliente, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;
}

@Entity('lecturas_medidores')
export class LecturaMedidor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ length: 200, nullable: true })
  fuente: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;
}
