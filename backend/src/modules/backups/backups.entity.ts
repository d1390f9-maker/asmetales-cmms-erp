import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('backups')
export class Backup {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', nullable: true })
  empresa_id: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ length: 20 })
  tipo: string; // completo, incremental, tablas

  @Column({ length: 20, default: 'en_progreso' })
  estado: string; // en_progreso, completado, fallido

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  tamano_mb: number;

  @Column({ length: 500, nullable: true })
  ruta_archivo: string;

  @Column({ type: 'text', nullable: true })
  error: string;

  @Column({ type: 'int', nullable: true })
  duracion_segundos: number;

  @Column({ type: 'int', nullable: true })
  tablas_respaldadas: number;

  @Column({ type: 'int', nullable: true })
  registros_totales: number;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}

@Entity('backup_config')
export class BackupConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, nullable: true })
  empresa_id: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ length: 10, default: 'diario' })
  frecuencia: string; // diario, semanal, mensual

  @Column({ length: 10, default: '02:00' })
  hora_ejecucion: string;

  @Column({ type: 'int', default: 30 })
  retencion_dias: number;

  @Column({ type: 'int', default: 10 })
  max_backups: number;

  @Column({ default: false })
  notificar_email: boolean;

  @Column({ length: 200, nullable: true })
  email_notificacion: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
