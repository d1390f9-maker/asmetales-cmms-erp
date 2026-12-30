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
import { Suscripcion } from '../../modules/licencias/licencia.entity';

export const PLAN_KEY = 'plan_requerido';
const PLAN_ORDER = ['cmms_starter', 'erp_core', 'industrial_pro', 'enterprise_ia'];

export const RequierePlan = (planMinimo: string) =>
  SetMetadata(PLAN_KEY, planMinimo);

@Injectable()
export class PlanGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @InjectRepository(Suscripcion)
    private readonly suscripcionRepo: Repository<Suscripcion>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const planMinimo = this.reflector.getAllAndOverride<string>(PLAN_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!planMinimo) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (user?.es_super_admin) return true;

    if (!user?.empresa_id) {
      throw new ForbiddenException('No se pudo determinar la empresa');
    }

    const suscripcion = await this.suscripcionRepo.findOne({
      where: { empresa_id: user.empresa_id, estado: 'activa' },
      relations: ['plan'],
    });

    if (!suscripcion?.plan) {
      throw new ForbiddenException('No tiene una suscripción activa');
    }

    const nivelMinimo = PLAN_ORDER.indexOf(planMinimo);
    const nivelActual = PLAN_ORDER.indexOf(suscripcion.plan.clave);

    if (nivelActual < nivelMinimo) {
      throw new ForbiddenException(
        `Esta funcionalidad requiere el plan "${planMinimo}" o superior.`,
      );
    }

    return true;
  }
}
