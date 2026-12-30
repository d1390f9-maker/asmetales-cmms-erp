import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';
import { Rol } from '../roles/rol.entity';
import { Exclude } from 'class-transformer';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  empresa_id: string;

  @Column('uuid', { nullable: true })
  rol_id: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ length: 200, unique: true })
  email: string;

  @Column()
  @Exclude()
  password_hash: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 50, nullable: true })
  cargo: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ default: false })
  es_super_admin: boolean;

  @Column({ nullable: true })
  @Exclude()
  two_factor_secret: string;

  @Column({ default: false })
  two_factor_enabled: boolean;

  @Column({ nullable: true })
  @Exclude()
  reset_token: string;

  @Column({ type: 'timestamp', nullable: true })
  reset_token_expires: Date;

  @Column('uuid', { nullable: true })
  cliente_id: string;

  @Column({ type: 'timestamp', nullable: true })
  ultimo_acceso: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Empresa, (e) => e.usuarios, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;

  @ManyToOne(() => Rol, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;
}
