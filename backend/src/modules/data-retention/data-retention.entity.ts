import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('data_retention_policies')
export class DataRetentionPolicy {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column()
  dias_retencion: number;

  @Column({ default: false })
  auto_eliminar: boolean;

  @Column({ default: false })
  archivar_antes: boolean;

  @Column({ default: true })
  activa: boolean;

  @Column({ nullable: true })
  ultima_limpieza: Date;

  @Column({ default: 0 })
  registros_eliminados: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
