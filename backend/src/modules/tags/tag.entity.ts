import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 7, default: '#6366f1' })
  color: string;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('entity_tags')
export class EntityTag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('uuid')
  empresa_id: string;

  @Column()
  tag_id: number;

  @Column({ length: 50 })
  entidad_tipo: string;

  @Column()
  entidad_id: number;
}
