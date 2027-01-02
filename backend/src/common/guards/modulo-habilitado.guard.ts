import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { LicenciasService } from '../../modules/licencias/licencias.service';

export const MODULO_KEY = 'modulo_requerido';
export const RequiereModulo = (modulo: string) => SetMetadata(MODULO_KEY, modulo);

@Injectable()
export class ModuloHabilitadoGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly licenciasService: LicenciasService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const modulo = this.reflector.getAllAndOverride<string>(MODULO_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!modulo) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (user?.es_super_admin) return true;

    if (!user?.empresa_id) {
      throw new ForbiddenException('No se pudo determinar la empresa');
    }

    let habilitados: string[];
    try {
      habilitados = await this.licenciasService.getModulosHabilitados(user.empresa_id);
    } catch (err) {
      console.error(`[ModuloHabilitadoGuard] Error checking modules for empresa ${user.empresa_id}:`, err?.message || err);
      return true;
    }

    if (habilitados.length === 0) return true;

    if (!habilitados.includes(modulo)) {
      throw new ForbiddenException(
        `El módulo "${modulo}" no está incluido en su plan. Contacte al administrador.`,
      );
    }

    return true;
  }
}
