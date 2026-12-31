import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from '../../modules/roles/rol.entity';

export const PERMISO_KEY = 'permiso_requerido';

export const RequierePermiso = (...permisos: string[]) =>
  SetMetadata(PERMISO_KEY, permisos);

@Injectable()
export class PermissionsGuard implements CanActivate {
  private cache = new Map<string, { permisos: string[]; ts: number }>();
  private readonly TTL = 60_000;

  constructor(
    private readonly reflector: Reflector,
    @InjectRepository(Rol) private readonly rolRepo: Repository<Rol>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndOverride<string[]>(PERMISO_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (user?.es_super_admin) return true;

    if (!user?.rol_id) {
      throw new ForbiddenException(
        'No tiene un rol asignado. Contacte al administrador.',
      );
    }

    const permisos = await this.getPermisos(user.rol_id);

    if (permisos.includes('*')) return true;

    const missing = required.filter((p) => !permisos.includes(p));
    if (missing.length > 0) {
      throw new ForbiddenException(
        `Permiso insuficiente. Requiere: ${missing.join(', ')}`,
      );
    }

    return true;
  }

  private async getPermisos(rolId: string): Promise<string[]> {
    const cached = this.cache.get(rolId);
    if (cached && Date.now() - cached.ts < this.TTL) {
      return cached.permisos;
    }

    const rol = await this.rolRepo.findOne({
      where: { id: rolId },
      select: ['id', 'permisos'],
    });

    const permisos = rol?.permisos ?? [];
    this.cache.set(rolId, { permisos, ts: Date.now() });

    if (this.cache.size > 500) {
      const oldest = [...this.cache.entries()].sort(
        (a, b) => a[1].ts - b[1].ts,
      );
      for (let i = 0; i < 100; i++) this.cache.delete(oldest[i][0]);
    }

    return permisos;
  }
}
