import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('user_sessions')
export class UserSession {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuario_id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 45 })
  ip_address: string;

  @Column({ length: 500, nullable: true })
  user_agent: string;

  @Column({ length: 50, nullable: true })
  dispositivo: string;

  @Column({ length: 100, nullable: true })
  ubicacion: string;

  @Column({ default: true })
  activa: boolean;

  @CreateDateColumn()
  created_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  last_activity: Date;
}
