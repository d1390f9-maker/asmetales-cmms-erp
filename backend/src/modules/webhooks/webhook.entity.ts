import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('webhooks')
export class Webhook {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 500 })
  url: string;

  @Column({ type: 'simple-array' })
  eventos: string[];

  @Column({ default: true })
  activo: boolean;

  @Column({ length: 64, nullable: true })
  secret: string;

  @Column({ type: 'int', default: 0 })
  entregas_exitosas: number;

  @Column({ type: 'int', default: 0 })
  entregas_fallidas: number;

  @Column({ type: 'timestamp', nullable: true })
  ultimo_envio: Date;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
