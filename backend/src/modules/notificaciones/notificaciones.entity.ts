import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('notificaciones')
export class Notificacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ nullable: true })
  usuario_id: number;

  @Column({ length: 50 })
  tipo: string; // pm_vencido, ot_pendiente, factura_vencer, inventario_bajo, inspeccion_pendiente, general

  @Column({ length: 20 })
  prioridad: string; // baja, media, alta, urgente

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  mensaje: string;

  @Column({ length: 200, nullable: true })
  enlace: string;

  @Column({ default: false })
  leida: boolean;

  @Column({ type: 'timestamp', nullable: true })
  leida_en: Date;

  @Column({ length: 20, default: 'sistema' })
  canal: string; // sistema, email, whatsapp

  @Column({ default: false })
  enviada: boolean;

  @Column({ type: 'timestamp', nullable: true })
  enviada_en: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('alertas_config')
export class AlertaConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  tipo_alerta: string; // pm_vencido, ot_pendiente, factura_vencer, inventario_bajo

  @Column({ default: true })
  activa: boolean;

  @Column({ type: 'int', default: 7 })
  dias_anticipacion: number;

  @Column({ default: true })
  notificar_sistema: boolean;

  @Column({ default: false })
  notificar_email: boolean;

  @Column({ default: false })
  notificar_whatsapp: boolean;

  @Column({ type: 'simple-array', nullable: true })
  emails_destino: string[];

  @Column({ type: 'simple-array', nullable: true })
  telefonos_destino: string[];

  @Column({ length: 10, default: '08:00' })
  hora_envio: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
