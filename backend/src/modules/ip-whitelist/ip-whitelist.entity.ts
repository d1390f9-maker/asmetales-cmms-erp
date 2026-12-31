import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('ip_whitelist')
export class IpWhitelist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 45 })
  ip_address: string;

  @Column({ nullable: true, length: 100 })
  descripcion: string;

  @Column({ default: true })
  activa: boolean;

  @Column({ nullable: true })
  creado_por: string;

  @CreateDateColumn()
  created_at: Date;
}
