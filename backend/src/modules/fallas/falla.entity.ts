import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Activo } from '../activos/activo.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('registros_falla')
export class RegistroFalla {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid')
  activo_id: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ type: 'timestamp' })
  fecha: Date;

  @Column({ length: 500 })
  descripcion: string;

  @Column({ length: 100, nullable: true })
  componente: string;

  @Column({ length: 100, nullable: true })
  modo_falla: string;

  @Column({ length: 50, default: 'media' })
  severidad: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  tiempo_parada_horas: number;

  @Column({ type: 'text', nullable: true })
  causa_raiz: string;

  @Column({ type: 'text', nullable: true })
  accion_correctiva: string;

  @Column({ length: 200, nullable: true })
  reportado_por: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Activo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'activo_id' })
  activo: Activo;

  @ManyToOne(() => Cliente, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;
}
