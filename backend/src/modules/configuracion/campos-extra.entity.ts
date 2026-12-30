import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('campos_extra_definicion')
@Index(['empresa_id', 'entidad', 'clave'], { unique: true })
export class CampoExtraDefinicion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column({ length: 100 })
  clave: string;

  @Column({ length: 150 })
  etiqueta: string;

  @Column({ length: 20, default: 'texto' })
  tipo: string; // texto, numero, fecha, booleano, lista, multilinea

  @Column({ type: 'jsonb', nullable: true })
  opciones: any; // For tipo='lista': { items: string[] }

  @Column({ default: false })
  requerido: boolean;

  @Column({ type: 'int', default: 0 })
  orden: number;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;
}

@Entity('campos_extra_valores')
@Index(['empresa_id', 'entidad', 'entidad_id', 'campo_id'], { unique: true })
export class CampoExtraValor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  empresa_id: string;

  @Column({ length: 50 })
  entidad: string;

  @Column({ type: 'uuid' })
  entidad_id: string;

  @Column({ type: 'uuid' })
  campo_id: string;

  @Column({ type: 'jsonb', nullable: true })
  valor: any;

  @CreateDateColumn()
  created_at: Date;
}
