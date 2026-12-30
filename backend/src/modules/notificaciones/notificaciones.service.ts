import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, IsNull } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Notificacion, AlertaConfig } from './notificaciones.entity';
import * as nodemailer from 'nodemailer';

@Injectable()
export class NotificacionesService {
  private readonly logger = new Logger(NotificacionesService.name);
  private transporter: nodemailer.Transporter;

  constructor(
    @InjectRepository(Notificacion)
    private notiRepo: Repository<Notificacion>,
    @InjectRepository(AlertaConfig)
    private alertaRepo: Repository<AlertaConfig>,
  ) {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async findAll(empresaId: string, query?: { tipo?: string; leida?: string; limite?: number }) {
    const where: any = { empresa_id: empresaId };
    if (query?.tipo) where.tipo = query.tipo;
    if (query?.leida === 'true') where.leida = true;
    if (query?.leida === 'false') where.leida = false;

    return this.notiRepo.find({
      where,
      order: { created_at: 'DESC' },
      take: query?.limite || 50,
    });
  }

  async getNoLeidas(empresaId: string, usuarioId?: number) {
    const where: any = { empresa_id: empresaId, leida: false };
    if (usuarioId) where.usuario_id = usuarioId;
    const count = await this.notiRepo.count({ where });
    const recientes = await this.notiRepo.find({
      where,
      order: { created_at: 'DESC' },
      take: 10,
    });
    return { no_leidas: count, recientes };
  }

  async marcarLeida(id: number, empresaId: string) {
    await this.notiRepo.update(
      { id, empresa_id: empresaId },
      { leida: true, leida_en: new Date() },
    );
    return { marcada: true };
  }

  async marcarTodasLeidas(empresaId: string, usuarioId?: number) {
    const where: any = { empresa_id: empresaId, leida: false };
    if (usuarioId) where.usuario_id = usuarioId;
    const result = await this.notiRepo.update(where, { leida: true, leida_en: new Date() });
    return { marcadas: result.affected };
  }

  async crearNotificacion(data: Partial<Notificacion>) {
    const noti = this.notiRepo.create(data);
    const saved = await this.notiRepo.save(noti);

    if (data.canal === 'email') {
      await this.enviarEmail(saved);
    }

    return saved;
  }

  async getAlertasConfig(empresaId: string) {
    return this.alertaRepo.find({ where: { empresa_id: empresaId } });
  }

  async upsertAlertaConfig(empresaId: string, data: Partial<AlertaConfig>) {
    const existing = await this.alertaRepo.findOne({
      where: { empresa_id: empresaId, tipo_alerta: data.tipo_alerta },
    });
    if (existing) {
      await this.alertaRepo.update(existing.id, data);
      return this.alertaRepo.findOne({ where: { id: existing.id } });
    }
    return this.alertaRepo.save(this.alertaRepo.create({ ...data, empresa_id: empresaId }));
  }

  private async enviarEmail(noti: Notificacion) {
    if (!process.env.SMTP_USER) {
      this.logger.warn('SMTP no configurado, email no enviado');
      return;
    }
    try {
      await this.transporter.sendMail({
        from: `"ASM·360°" <${process.env.SMTP_USER}>`,
        to: (noti.metadata as any)?.email_destino || process.env.SMTP_USER,
        subject: `[ASM·360°] ${noti.titulo}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:#2563eb;color:white;padding:20px;border-radius:8px 8px 0 0;">
              <h2 style="margin:0;">ASM·360° Suite</h2>
            </div>
            <div style="padding:20px;border:1px solid #e2e8f0;border-radius:0 0 8px 8px;">
              <h3 style="color:#0f172a;">${noti.titulo}</h3>
              <p style="color:#475569;">${noti.mensaje}</p>
              ${noti.enlace ? `<a href="${noti.enlace}" style="display:inline-block;padding:10px 20px;background:#2563eb;color:white;border-radius:6px;text-decoration:none;">Ver en ASM·360°</a>` : ''}
              <hr style="margin:20px 0;border:none;border-top:1px solid #e2e8f0;">
              <p style="color:#94a3b8;font-size:12px;">Este es un mensaje automático del sistema ASM·360°</p>
            </div>
          </div>
        `,
      });
      await this.notiRepo.update(noti.id, { enviada: true, enviada_en: new Date() });
    } catch (err) {
      this.logger.error(`Error enviando email: ${err.message}`);
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_7AM)
  async verificarAlertasPM() {
    this.logger.log('Ejecutando verificación de alertas PM...');
    try {
      const alertas = await this.alertaRepo.find({
        where: { tipo_alerta: 'pm_vencido', activa: true },
      });

      for (const alerta of alertas) {
        const pmVencidos = await this.notiRepo.manager.query(
          `SELECT pm.id, pm.nombre, pm.proxima_ejecucion, a.nombre as activo_nombre
           FROM planes_mantenimiento pm
           LEFT JOIN activos_cmms a ON a.id = pm.activo_id
           WHERE pm.empresa_id = $1
             AND pm.estado = 'activo'
             AND pm.proxima_ejecucion <= NOW() + INTERVAL '${alerta.dias_anticipacion} days'
             AND pm.proxima_ejecucion >= NOW() - INTERVAL '30 days'`,
          [alerta.empresa_id],
        );

        for (const pm of pmVencidos) {
          const exists = await this.notiRepo.findOne({
            where: {
              empresa_id: alerta.empresa_id,
              tipo: 'pm_vencido',
              metadata: { pm_id: pm.id } as any,
              leida: false,
            },
          });
          if (!exists) {
            await this.crearNotificacion({
              empresa_id: alerta.empresa_id,
              tipo: 'pm_vencido',
              prioridad: 'alta',
              titulo: `PM próximo: ${pm.nombre}`,
              mensaje: `El plan de mantenimiento "${pm.nombre}" para ${pm.activo_nombre || 'equipo'} está programado para ${new Date(pm.proxima_ejecucion).toLocaleDateString('es-CO')}.`,
              enlace: '/planes-pm',
              canal: alerta.notificar_email ? 'email' : 'sistema',
              metadata: { pm_id: pm.id },
            });
          }
        }
      }
    } catch (err) {
      this.logger.error(`Error en alertas PM: ${err.message}`);
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_7AM)
  async verificarFacturasVencer() {
    this.logger.log('Verificando facturas por vencer...');
    try {
      const alertas = await this.alertaRepo.find({
        where: { tipo_alerta: 'factura_vencer', activa: true },
      });

      for (const alerta of alertas) {
        const facturas = await this.notiRepo.manager.query(
          `SELECT f.id, f.numero, f.total, f.fecha_vencimiento, c.nombre as cliente
           FROM facturas f
           LEFT JOIN clientes c ON c.id = f.cliente_id
           WHERE f.empresa_id = $1
             AND f.estado IN ('pendiente', 'enviada')
             AND f.fecha_vencimiento <= NOW() + INTERVAL '${alerta.dias_anticipacion} days'
             AND f.fecha_vencimiento >= NOW() - INTERVAL '7 days'`,
          [alerta.empresa_id],
        );

        for (const fac of facturas) {
          await this.crearNotificacion({
            empresa_id: alerta.empresa_id,
            tipo: 'factura_vencer',
            prioridad: new Date(fac.fecha_vencimiento) < new Date() ? 'urgente' : 'alta',
            titulo: `Factura ${fac.numero} por vencer`,
            mensaje: `Factura ${fac.numero} de ${fac.cliente || 'cliente'} por $${Number(fac.total).toLocaleString('es-CO')} vence el ${new Date(fac.fecha_vencimiento).toLocaleDateString('es-CO')}.`,
            enlace: '/facturacion',
            canal: alerta.notificar_email ? 'email' : 'sistema',
            metadata: { factura_id: fac.id },
          });
        }
      }
    } catch (err) {
      this.logger.error(`Error en alertas facturas: ${err.message}`);
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_7AM)
  async verificarOTPendientes() {
    this.logger.log('Verificando OTs pendientes...');
    try {
      const alertas = await this.alertaRepo.find({
        where: { tipo_alerta: 'ot_pendiente', activa: true },
      });

      for (const alerta of alertas) {
        const ots = await this.notiRepo.manager.query(
          `SELECT ot.id, ot.numero_ot, ot.descripcion, ot.fecha_programada, a.nombre as activo_nombre
           FROM ordenes_trabajo ot
           LEFT JOIN activos_cmms a ON a.id = ot.activo_id
           WHERE ot.empresa_id = $1
             AND ot.estado = 'abierta'
             AND ot.fecha_programada <= NOW() - INTERVAL '${alerta.dias_anticipacion} days'`,
          [alerta.empresa_id],
        );

        for (const ot of ots) {
          const exists = await this.notiRepo.findOne({
            where: { empresa_id: alerta.empresa_id, tipo: 'ot_pendiente', metadata: { ot_id: ot.id } as any, leida: false },
          });
          if (!exists) {
            await this.crearNotificacion({
              empresa_id: alerta.empresa_id,
              tipo: 'ot_pendiente',
              prioridad: 'alta',
              titulo: `OT sin atender: ${ot.numero_ot}`,
              mensaje: `La OT "${ot.descripcion}" para ${ot.activo_nombre || 'equipo'} programada para ${new Date(ot.fecha_programada).toLocaleDateString('es-CO')} no ha sido iniciada.`,
              enlace: '/ordenes-trabajo',
              canal: alerta.notificar_email ? 'email' : 'sistema',
              metadata: { ot_id: ot.id },
            });
          }
        }
      }
    } catch (err) {
      this.logger.error(`Error en alertas OT: ${err.message}`);
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_7AM)
  async verificarInventarioBajo() {
    this.logger.log('Verificando inventario bajo...');
    try {
      const alertas = await this.alertaRepo.find({
        where: { tipo_alerta: 'inventario_bajo', activa: true },
      });

      for (const alerta of alertas) {
        const productos = await this.notiRepo.manager.query(
          `SELECT id, codigo, nombre, stock_actual, stock_minimo
           FROM productos
           WHERE empresa_id = $1
             AND stock_actual <= stock_minimo
             AND stock_minimo > 0`,
          [alerta.empresa_id],
        );

        for (const prod of productos) {
          await this.crearNotificacion({
            empresa_id: alerta.empresa_id,
            tipo: 'inventario_bajo',
            prioridad: prod.stock_actual === 0 ? 'urgente' : 'alta',
            titulo: `Stock bajo: ${prod.nombre}`,
            mensaje: `${prod.codigo} - ${prod.nombre}: stock actual ${prod.stock_actual} (mínimo: ${prod.stock_minimo}).`,
            enlace: '/inventario',
            canal: alerta.notificar_email ? 'email' : 'sistema',
            metadata: { producto_id: prod.id },
          });
        }
      }
    } catch (err) {
      this.logger.error(`Error en alertas inventario: ${err.message}`);
    }
  }
}
