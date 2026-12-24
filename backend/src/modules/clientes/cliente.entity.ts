import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 20, nullable: true })
  nit: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ length: 200, nullable: true })
  contacto: string;

  @Column({ length: 200, nullable: true })
  email: string;

  @Column({ length: 50, nullable: true })
  telefono: string;

  @Column({ length: 300, nullable: true })
  direccion: string;

  @Column({ length: 100, nullable: true })
  ciudad: string;

  @Column({ length: 100, nullable: true })
  pais: string;

  @Column({ length: 20, default: 'NIT' })
  tipo_documento: string;

  @Column({ length: 50, nullable: true })
  regimen_tributario: string;

  @Column({ length: 200, nullable: true })
  responsabilidades_dian: string;

  @Column({ length: 200, nullable: true })
  actividad_economica: string;

  @Column({ length: 100, nullable: true })
  departamento: string;

  @Column({ length: 50, nullable: true })
  nombre_corto: string;

  @Column({ length: 100, nullable: true })
  forma_pago: string;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column({ length: 100, nullable: true, unique: true })
  token_acceso: string;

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
