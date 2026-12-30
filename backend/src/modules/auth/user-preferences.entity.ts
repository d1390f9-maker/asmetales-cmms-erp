import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('user_preferences')
export class UserPreferences {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuario_id: string;

  @Column({ length: 10, default: 'es' })
  idioma: string;

  @Column({ length: 10, default: 'light' })
  tema: string;

  @Column({ length: 50, default: 'America/Bogota' })
  timezone: string;

  @Column({ default: true })
  notif_email: boolean;

  @Column({ default: true })
  notif_push: boolean;

  @Column({ default: true })
  notif_ot_asignada: boolean;

  @Column({ default: true })
  notif_pm_vencido: boolean;

  @Column({ default: true })
  notif_stock_bajo: boolean;

  @Column({ default: true })
  notif_factura_vencer: boolean;

  @Column({ length: 20, default: 'DD/MM/YYYY' })
  formato_fecha: string;

  @Column({ length: 100, default: '/dashboard' })
  pagina_inicio: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
