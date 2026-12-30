import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Empresa } from '../empresas/empresa.entity';

@Entity('api_keys')
export class ApiKey {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 64, unique: true })
  key_hash: string;

  @Column({ length: 8 })
  key_prefix: string;

  @Column({ type: 'simple-array', nullable: true })
  permisos: string[];

  @Column({ default: true })
  activa: boolean;

  @Column({ type: 'timestamp', nullable: true })
  ultimo_uso: Date;

  @Column({ type: 'int', default: 0 })
  uso_total: number;

  @Column({ type: 'timestamp', nullable: true })
  expira_en: Date;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Empresa)
  @JoinColumn({ name: 'empresa_id' })
  empresa: Empresa;
}
