import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  ForbiddenException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class TenantIsolationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || user.es_super_admin) return next.handle();

    const empresaId = user.empresa_id;
    if (!empresaId) return next.handle();

    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          return data.filter((item) => {
            if (item?.empresa_id && item.empresa_id !== empresaId) {
              return false;
            }
            return true;
          });
        }

        if (data?.data && Array.isArray(data.data)) {
          data.data = data.data.filter((item: any) => {
            if (item?.empresa_id && item.empresa_id !== empresaId) {
              return false;
            }
            return true;
          });
          return data;
        }

        if (data?.empresa_id && data.empresa_id !== empresaId) {
          throw new ForbiddenException('No tiene acceso a este recurso');
        }

        return data;
      }),
    );
  }
}
