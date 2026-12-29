import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, tap } from 'rxjs';
import { LicenciasService } from '../../modules/licencias/licencias.service';

export const AUDIT_KEY = 'audit_config';
export const Auditar = (entidad: string) => SetMetadata(AUDIT_KEY, entidad);

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly licenciasService: LicenciasService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const entidad = this.reflector.getAllAndOverride<string>(AUDIT_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!entidad) return next.handle();

    const request = context.switchToHttp().getRequest();
    const method = request.method;

    if (method === 'GET') return next.handle();

    const user = request.user;
    const accion =
      method === 'POST' ? 'crear' : method === 'PUT' || method === 'PATCH' ? 'actualizar' : 'eliminar';

    return next.handle().pipe(
      tap((result) => {
        this.licenciasService
          .registrar({
            empresa_id: user?.empresa_id,
            usuario_id: user?.id,
            accion,
            entidad,
            entidad_id: request.params?.id || result?.id,
            datos_nuevos: method === 'POST' ? request.body : undefined,
            ip: request.ip,
            user_agent: request.headers?.['user-agent'],
          })
          .catch(() => {});
      }),
    );
  }
}
