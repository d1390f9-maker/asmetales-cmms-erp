import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Proveedor } from '../proveedores/proveedor.entity';

@Entity('remisiones')
export class Remision {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  consecutivo: string;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column('uuid', { nullable: true })
  proveedor_id: string;

  @Column({ length: 20, default: 'venta' })
  tipo_documento: string;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'date', nullable: true })
  fecha_entrega: Date;

  @Column('uuid', { nullable: true })
  oc_cliente_id: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 200, nullable: true })
  guia_transporte: string;

  @Column({ length: 200, nullable: true })
  proveedor_transporte: string;

  @Column({ length: 50, nullable: true })
  appsheet_row_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Cliente, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;

  @ManyToOne(() => Proveedor, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'proveedor_id' })
  proveedor: Proveedor;
}
