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

  @Column({ length: 500, nullable: true })
  favicon_url: string;

  @Column({ length: 7, nullable: true })
  color_primario: string;

  @Column({ length: 7, nullable: true })
  color_secundario: string;

  @Column({ length: 100, nullable: true })
  nombre_app: string;

  @Column({ length: 50, default: 'Responsable de IVA' })
  regimen_tributario: string;

  @Column({ type: 'text', nullable: true })
  responsabilidades_dian: string;

  @Column({ length: 200, nullable: true })
  actividades_economicas: string;

  @Column({ length: 10, nullable: true })
  codigo_municipio_dian: string;

  @Column({ length: 50, default: 'Persona Jurídica' })
  tipo_contribuyente: string;

  @Column({ length: 1, nullable: true })
  digito_verificacion: string;

  @Column({ length: 200, nullable: true })
  representante_legal: string;

  @Column({ length: 20, nullable: true })
  representante_legal_cc: string;

  @Column({ length: 100, nullable: true })
  software_id_dian: string;

  @Column({ length: 100, nullable: true })
  software_pin_dian: string;

  @Column({ length: 20, default: 'pruebas' })
  ambiente_dian: string;

  @Column({ length: 200, nullable: true })
  certificado_digital_nombre: string;

  @Column({ length: 10, default: 'FV' })
  prefijo_facturacion: string;

  @Column({ length: 50, nullable: true })
  numero_resolucion_vigente: string;

  @Column({ length: 50, nullable: true, unique: true })
  slug: string;

  @Column({ length: 100, nullable: true, unique: true })
  subdominio: string;

  @Column({ length: 5, default: 'CO' })
  pais_principal: string;

  @Column({ length: 10, default: 'es-CO' })
  idioma_default: string;

  @Column({ length: 5, default: 'COP' })
  moneda_reporte: string;

  @Column({ length: 100, nullable: true })
  plantilla_sector: string;

  @Column({ length: 20, default: 'completado' })
  estado_onboarding: string;

  @Column({ default: true })
  activa: boolean;

  @Column({ length: 20, default: 'trial' })
  estado_licencia: string;

  @Column({ type: 'date', nullable: true })
  licencia_vence: Date;

  @Column({ type: 'jsonb', nullable: true })
  configuracion: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Usuario, (u) => u.empresa)
  usuarios: Usuario[];
}
