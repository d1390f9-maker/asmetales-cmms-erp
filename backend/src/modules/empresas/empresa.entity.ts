import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';

@Entity('empresas')
export class Empresa {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 20, unique: true })
  nit: string;

  @Column({ length: 200 })
  razon_social: string;

  @Column({ length: 200, nullable: true })
  nombre_comercial: string;

  @Column({ length: 300, nullable: true })
  direccion: string;

  @Column({ length: 100, nullable: true })
  ciudad: string;

  @Column({ length: 100, nullable: true })
  departamento: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 200, nullable: true })
  email: string;

  @Column({ length: 500, nullable: true })
  logo_url: string;

  @Column({ default: true })
  activa: boolean;

  @Column({ type: 'jsonb', nullable: true })
  configuracion: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Usuario, (u) => u.empresa)
  usuarios: Usuario[];
}
