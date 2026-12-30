import { TenantIsolationInterceptor } from './common/interceptors/tenant-isolation.interceptor';
import { of } from 'rxjs';
import { ExecutionContext, CallHandler } from '@nestjs/common';

describe('TenantIsolationInterceptor', () => {
  let interceptor: TenantIsolationInterceptor;

  beforeEach(() => {
    interceptor = new TenantIsolationInterceptor();
  });

  function mockContext(user: any): ExecutionContext {
    return {
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
    } as any;
  }

  function mockHandler(data: any): CallHandler {
    return { handle: () => of(data) } as any;
  }

  it('filters array responses by empresa_id', (done) => {
    const ctx = mockContext({ empresa_id: 'emp-1', es_super_admin: false });
    const data = [
      { id: 1, empresa_id: 'emp-1', name: 'mine' },
      { id: 2, empresa_id: 'emp-2', name: 'other tenant' },
      { id: 3, empresa_id: 'emp-1', name: 'also mine' },
    ];

    interceptor.intercept(ctx, mockHandler(data)).subscribe((result) => {
      expect(result).toHaveLength(2);
      expect(result.every((r: any) => r.empresa_id === 'emp-1')).toBe(true);
      done();
    });
  });

  it('allows super admin to see all data', (done) => {
    const ctx = mockContext({ empresa_id: 'emp-1', es_super_admin: true });
    const data = [
      { id: 1, empresa_id: 'emp-1' },
      { id: 2, empresa_id: 'emp-2' },
    ];

    interceptor.intercept(ctx, mockHandler(data)).subscribe((result) => {
      expect(result).toHaveLength(2);
      done();
    });
  });

  it('filters paginated { data: [] } responses', (done) => {
    const ctx = mockContext({ empresa_id: 'emp-1', es_super_admin: false });
    const data = {
      data: [
        { id: 1, empresa_id: 'emp-1' },
        { id: 2, empresa_id: 'emp-2' },
      ],
      total: 2,
    };

    interceptor.intercept(ctx, mockHandler(data)).subscribe((result) => {
      expect(result.data).toHaveLength(1);
      expect(result.data[0].empresa_id).toBe('emp-1');
      done();
    });
  });

  it('blocks single object from wrong tenant', (done) => {
    const ctx = mockContext({ empresa_id: 'emp-1', es_super_admin: false });
    const data = { id: 1, empresa_id: 'emp-2', name: 'forbidden' };

    interceptor.intercept(ctx, mockHandler(data)).subscribe({
      error: (err) => {
        expect(err.message).toContain('No tiene acceso');
        done();
      },
    });
  });

  it('passes through objects without empresa_id', (done) => {
    const ctx = mockContext({ empresa_id: 'emp-1', es_super_admin: false });
    const data = { id: 1, name: 'config data, no tenant' };

    interceptor.intercept(ctx, mockHandler(data)).subscribe((result) => {
      expect(result).toEqual(data);
      done();
    });
  });
});
