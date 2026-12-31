import { EmailService } from './email.service';

describe('EmailService', () => {
  let service: EmailService;
  const mockDs = { query: jest.fn().mockResolvedValue([]) } as any;

  beforeEach(() => {
    delete process.env.SMTP_USER;
    service = new EmailService(mockDs);
  });

  it('returns sent:false when SMTP not configured', async () => {
    const result = await service.sendEmail({ to: 'test@test.com', tipo: 'bienvenida' });
    expect(result.sent).toBe(false);
    expect(result.error).toBe('SMTP no configurado');
  });

  it('renders reset_password template with variables', async () => {
    const rendered = (service as any).interpolate(
      'Hola {{email}}, tu enlace: {{reset_url}}',
      { email: 'x@test.com', reset_url: 'https://app/reset?token=abc' },
    );
    expect(rendered).toBe('Hola x@test.com, tu enlace: https://app/reset?token=abc');
  });

  it('removes unresolved placeholders', async () => {
    const rendered = (service as any).interpolate(
      'Hola {{nombre}}, bienvenido a {{empresa}}',
      { nombre: 'Juan' },
    );
    expect(rendered).toBe('Hola Juan, bienvenido a ');
  });

  it('handles conditional blocks', async () => {
    const withLink = (service as any).interpolate(
      'Texto {{#enlace}}<a href="{{enlace}}">Ver</a>{{/enlace}}',
      { enlace: 'https://app/ot/1' },
    );
    expect(withLink).toContain('<a href="https://app/ot/1">Ver</a>');

    const noLink = (service as any).interpolate(
      'Texto {{#enlace}}<a href="{{enlace}}">Ver</a>{{/enlace}}',
      {},
    );
    expect(noLink).toBe('Texto ');
  });

  it('wraps body in Apeiron layout', () => {
    const html = (service as any).wrapInLayout('<p>Test</p>');
    expect(html).toContain('Apeiron Suite');
    expect(html).toContain('<p>Test</p>');
    expect(html).toContain('<!DOCTYPE html>');
  });

  it('loads tenant template from DB when available', async () => {
    mockDs.query.mockResolvedValueOnce([{ asunto: 'Custom {{nombre}}', cuerpo_html: '<b>{{nombre}}</b>' }]);
    const tpl = await (service as any).loadTenantTemplate('uuid-123', 'bienvenida');
    expect(tpl).toBeTruthy();
    expect(tpl.asunto).toBe('Custom {{nombre}}');
    expect(mockDs.query).toHaveBeenCalledWith(
      expect.stringContaining('email_templates'),
      ['uuid-123', 'bienvenida'],
    );
  });
});
