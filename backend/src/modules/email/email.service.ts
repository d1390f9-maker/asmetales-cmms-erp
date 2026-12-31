import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import * as nodemailer from 'nodemailer';

export interface SendEmailOptions {
  to: string | string[];
  tipo: string;
  variables?: Record<string, string>;
  empresa_id?: string;
  subject?: string;
  html?: string;
}

const DEFAULT_TEMPLATES: Record<string, { asunto: string; cuerpo: string }> = {
  bienvenida: {
    asunto: 'Bienvenido(a) a {{empresa}}',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">¡Hola, {{nombre}}!</h2>
      <p style="color:#475569;line-height:1.6;">Tu cuenta en <strong>{{empresa}}</strong> ha sido creada exitosamente.</p>
      <p style="color:#475569;">Tus credenciales de acceso:</p>
      <table style="margin:16px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Email:</td><td style="padding:4px 0;"><strong>{{email}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Contraseña temporal:</td><td style="padding:4px 0;"><strong>{{password_temporal}}</strong></td></tr>
      </table>
      <p style="color:#475569;">Te recomendamos cambiar tu contraseña al iniciar sesión.</p>
      <a href="{{url_login}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;margin-top:8px;">Iniciar sesión</a>`,
  },
  reset_password: {
    asunto: 'Restablecer contraseña — {{app_name}}',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">Restablecer contraseña</h2>
      <p style="color:#475569;line-height:1.6;">Recibimos una solicitud para restablecer la contraseña de tu cuenta <strong>{{email}}</strong>.</p>
      <p style="color:#475569;">Haz clic en el siguiente enlace (válido por 1 hora):</p>
      <a href="{{reset_url}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;margin:16px 0;">Restablecer contraseña</a>
      <p style="color:#94a3b8;font-size:13px;">Si no solicitaste este cambio, puedes ignorar este mensaje.</p>`,
  },
  ot_asignada: {
    asunto: 'Orden de trabajo {{ot_numero}} asignada',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">OT Asignada: {{ot_numero}}</h2>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Activo:</td><td style="padding:4px 0;">{{activo}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Tipo:</td><td style="padding:4px 0;">{{tipo}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Técnico:</td><td style="padding:4px 0;">{{tecnico}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Fecha programada:</td><td style="padding:4px 0;">{{fecha}}</td></tr>
      </table>
      <a href="{{url}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;">Ver orden de trabajo</a>`,
  },
  ot_completada: {
    asunto: 'Orden de trabajo {{ot_numero}} completada',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">OT Completada: {{ot_numero}}</h2>
      <p style="color:#475569;">La orden de trabajo ha sido completada exitosamente.</p>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Activo:</td><td style="padding:4px 0;">{{activo}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Técnico:</td><td style="padding:4px 0;">{{tecnico}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Fecha completada:</td><td style="padding:4px 0;">{{fecha_completada}}</td></tr>
      </table>`,
  },
  factura_emitida: {
    asunto: 'Factura {{factura_numero}} emitida',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">Factura emitida</h2>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Factura:</td><td style="padding:4px 0;"><strong>{{factura_numero}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Cliente:</td><td style="padding:4px 0;">{{cliente}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Total:</td><td style="padding:4px 0;"><strong>{{moneda}} {{total}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Vencimiento:</td><td style="padding:4px 0;">{{fecha_vencimiento}}</td></tr>
      </table>
      <a href="{{url}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;">Ver factura</a>`,
  },
  pago_recibido: {
    asunto: 'Pago recibido — Factura {{factura_numero}}',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">Pago registrado</h2>
      <p style="color:#475569;">Se ha registrado un pago a la factura <strong>{{factura_numero}}</strong>.</p>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Monto:</td><td style="padding:4px 0;"><strong>{{moneda}} {{monto}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Fecha:</td><td style="padding:4px 0;">{{fecha}}</td></tr>
      </table>`,
  },
  inventario_bajo: {
    asunto: 'Alerta: Stock bajo — {{producto}}',
    cuerpo: `
      <h2 style="color:#dc2626;margin:0 0 16px;">⚠ Inventario bajo</h2>
      <p style="color:#475569;">El siguiente producto está por debajo del stock mínimo:</p>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Producto:</td><td style="padding:4px 0;"><strong>{{producto}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Stock actual:</td><td style="padding:4px 0;color:#dc2626;font-weight:600;">{{stock_actual}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Stock mínimo:</td><td style="padding:4px 0;">{{stock_minimo}}</td></tr>
      </table>
      <a href="{{url}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;">Ver inventario</a>`,
  },
  mantenimiento_programado: {
    asunto: 'Mantenimiento programado — {{activo}}',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">Mantenimiento próximo</h2>
      <p style="color:#475569;">Se ha programado mantenimiento para el siguiente equipo:</p>
      <table style="margin:12px 0;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Activo:</td><td style="padding:4px 0;"><strong>{{activo}}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Tipo:</td><td style="padding:4px 0;">{{tipo_mantenimiento}}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Fecha programada:</td><td style="padding:4px 0;">{{fecha_programada}}</td></tr>
      </table>`,
  },
  suscripcion_por_vencer: {
    asunto: 'Tu suscripción vence pronto — {{empresa}}',
    cuerpo: `
      <h2 style="color:#f59e0b;margin:0 0 16px;">Suscripción por vencer</h2>
      <p style="color:#475569;">La suscripción de <strong>{{empresa}}</strong> al plan <strong>{{plan}}</strong> vence el <strong>{{fecha_vencimiento}}</strong>.</p>
      <p style="color:#475569;">Quedan <strong>{{dias_restantes}} días</strong> para renovar.</p>
      <a href="{{url}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;">Renovar suscripción</a>`,
  },
  generico: {
    asunto: '{{titulo}}',
    cuerpo: `
      <h2 style="color:#0f172a;margin:0 0 16px;">{{titulo}}</h2>
      <p style="color:#475569;line-height:1.6;">{{mensaje}}</p>
      {{#enlace}}<a href="{{enlace}}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:white;border-radius:8px;text-decoration:none;font-weight:600;margin-top:8px;">Ver en Apeiron Suite</a>{{/enlace}}`,
  },
};

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;
  private readonly fromAddress: string;
  private readonly appName: string;

  constructor(private readonly ds: DataSource) {
    this.appName = process.env.APP_NAME || 'Apeiron Suite';
    this.fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@apeiron.io';

    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail(options: SendEmailOptions): Promise<{ sent: boolean; error?: string }> {
    if (!process.env.SMTP_USER) {
      this.logger.warn(`SMTP no configurado, email "${options.tipo}" no enviado a ${options.to}`);
      return { sent: false, error: 'SMTP no configurado' };
    }

    try {
      const { subject, html } = await this.renderEmail(options);

      await this.transporter.sendMail({
        from: `"${this.appName}" <${this.fromAddress}>`,
        to: Array.isArray(options.to) ? options.to.join(', ') : options.to,
        subject,
        html,
      });

      this.logger.log(`Email "${options.tipo}" enviado a ${options.to}`);
      return { sent: true };
    } catch (err) {
      this.logger.error(`Error enviando email "${options.tipo}" a ${options.to}: ${err.message}`);
      return { sent: false, error: err.message };
    }
  }

  private async renderEmail(options: SendEmailOptions): Promise<{ subject: string; html: string }> {
    let subject = options.subject || '';
    let body = options.html || '';

    if (!subject || !body) {
      const dbTemplate = options.empresa_id
        ? await this.loadTenantTemplate(options.empresa_id, options.tipo)
        : null;

      if (dbTemplate) {
        subject = subject || dbTemplate.asunto;
        body = body || dbTemplate.cuerpo_html;
      } else {
        const builtin = DEFAULT_TEMPLATES[options.tipo] || DEFAULT_TEMPLATES.generico;
        subject = subject || builtin.asunto;
        body = body || builtin.cuerpo;
      }
    }

    const vars = { ...options.variables, app_name: this.appName };
    subject = this.interpolate(subject, vars);
    body = this.interpolate(body, vars);

    return { subject, html: this.wrapInLayout(body) };
  }

  private async loadTenantTemplate(empresaId: string, tipo: string) {
    try {
      const [row] = await this.ds.query(
        `SELECT asunto, cuerpo_html FROM email_templates WHERE empresa_id = $1 AND tipo = $2 AND activo = true LIMIT 1`,
        [empresaId, tipo],
      );
      return row || null;
    } catch {
      return null;
    }
  }

  private interpolate(text: string, vars: Record<string, string>): string {
    let result = text;
    for (const [key, value] of Object.entries(vars)) {
      result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value ?? '');
    }
    result = result.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (_, key, content) => {
      return vars[key] ? content.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), vars[key]) : '';
    });
    result = result.replace(/\{\{\w+\}\}/g, '');
    return result;
  }

  private wrapInLayout(body: string): string {
    const year = new Date().getFullYear();
    return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr><td style="background:linear-gradient(135deg,#6366f1,#4f46e5);padding:24px 32px;border-radius:12px 12px 0 0;">
          <h1 style="margin:0;color:white;font-size:22px;font-weight:700;letter-spacing:-0.3px;">Apeiron Suite</h1>
          <p style="margin:4px 0 0;color:rgba(255,255,255,0.75);font-size:13px;">Sistema Industrial Inteligente</p>
        </td></tr>
        <tr><td style="background:white;padding:32px;border:1px solid #e2e8f0;border-top:none;">
          ${body}
        </td></tr>
        <tr><td style="background:#f8fafc;padding:20px 32px;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;">
          <p style="margin:0;color:#94a3b8;font-size:12px;text-align:center;">
            &copy; ${year} Apeiron Suite &mdash; Este es un mensaje automático, no respondas a este correo.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  }
}
