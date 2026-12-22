import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './rol.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { CreateRolDto, UpdateRolDto } from './dto/create-rol.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Rol) private readonly repo: Repository<Rol>,
    @InjectRepository(Usuario) private readonly usuarioRepo: Repository<Usuario>,
  ) {}

  async findAll(empresaId: string) {
    const roles = await this.repo.find({
      where: { empresa_id: empresaId },
      order: { es_predefinido: 'DESC', nombre: 'ASC' },
    });
    const counts = await this.usuarioRepo
      .createQueryBuilder('u')
      .select('u.rol_id', 'rol_id')
      .addSelect('COUNT(*)::int', 'count')
      .where('u.empresa_id = :eid', { eid: empresaId })
      .andWhere('u.rol_id IS NOT NULL')
      .groupBy('u.rol_id')
      .getRawMany<{ rol_id: string; count: number }>();
    const countMap = new Map(counts.map((c) => [c.rol_id, c.count]));
    return roles.map((r) => ({ ...r, usuarios_count: countMap.get(r.id) || 0 }));
  }

  async findOne(id: string, empresaId: string) {
    const r = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!r) throw new NotFoundException('Rol no encontrado');
    return r;
  }

  create(dto: CreateRolDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: string, empresaId: string, dto: UpdateRolDto) {
    const rol = await this.findOne(id, empresaId);
    if (rol.es_predefinido) {
      throw new BadRequestException('Los roles predefinidos no se pueden modificar');
    }
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    const rol = await this.findOne(id, empresaId);
    if (rol.es_predefinido) {
      throw new BadRequestException('Los roles predefinidos no se pueden eliminar');
    }
    const usersWithRole = await this.usuarioRepo.count({ where: { rol_id: id, empresa_id: empresaId } });
    if (usersWithRole > 0) {
      throw new BadRequestException(`No se puede eliminar: ${usersWithRole} usuario(s) tienen este rol asignado`);
    }
    await this.repo.delete(id);
    return { deleted: true };
  }
}
