import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class EmpresaInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const empresaId = request.user?.empresa_id;
    if (empresaId) {
      if (request.body && typeof request.body === 'object') {
        request.body.empresa_id = empresaId;
      }
      if (!request.query) request.query = {};
      request.query.empresa_id = empresaId;
    }
    return next.handle();
  }
}
