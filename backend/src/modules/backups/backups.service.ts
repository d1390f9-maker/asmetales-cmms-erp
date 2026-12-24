import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Backup, BackupConfig } from './backups.entity';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class BackupsService {
  private readonly logger = new Logger(BackupsService.name);
  private readonly backupDir = process.env.BACKUP_DIR || '/var/backups/asm360';

  constructor(
    @InjectRepository(Backup)
    private backupRepo: Repository<Backup>,
    @InjectRepository(BackupConfig)
    private configRepo: Repository<BackupConfig>,
  ) {
    if (!fs.existsSync(this.backupDir)) {
      try { fs.mkdirSync(this.backupDir, { recursive: true }); } catch {}
    }
  }

  async findAll(query?: { estado?: string; limite?: number }) {
    const where: any = {};
    if (query?.estado) where.estado = query.estado;
    return this.backupRepo.find({
      where,
      order: { created_at: 'DESC' },
      take: query?.limite || 20,
    });
  }

  async getStats() {
    const total = await this.backupRepo.count();
    const ultimo = await this.backupRepo.findOne({
      where: { estado: 'completado' },
      order: { created_at: 'DESC' },
    });
    const tamanoTotal = await this.backupRepo.createQueryBuilder('b')
      .select('SUM(b.tamano_mb)', 'total_mb')
      .where('b.estado = :estado', { estado: 'completado' })
      .getRawOne();
    const fallidos = await this.backupRepo.count({ where: { estado: 'fallido' } });
    return {
      total_backups: total,
      ultimo_backup: ultimo,
      tamano_total_mb: parseFloat(tamanoTotal?.total_mb || '0'),
      fallidos,
    };
  }

  async ejecutarBackup(tipo: string = 'completo'): Promise<Backup> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const nombre = `asm360_${tipo}_${timestamp}`;
    const fileName = `${nombre}.sql.gz`;
    const filePath = path.join(this.backupDir, fileName);

    const backup = await this.backupRepo.save(this.backupRepo.create({
      nombre,
      tipo,
      estado: 'en_progreso',
      ruta_archivo: filePath,
    }));

    const startTime = Date.now();

    try {
      const dbHost = process.env.DB_HOST || 'localhost';
      const dbPort = process.env.DB_PORT || '5432';
      const dbName = process.env.DB_NAME || 'asmetales_db';
      const dbUser = process.env.DB_USER || 'asmetales';

      const pgPassEnv = process.env.DB_PASSWORD ? `PGPASSWORD="${process.env.DB_PASSWORD}"` : '';
      const cmd = `${pgPassEnv} pg_dump -h ${dbHost} -p ${dbPort} -U ${dbUser} -d ${dbName} --no-owner --no-privileges | gzip > ${filePath}`;

      execSync(cmd, { shell: '/bin/bash', timeout: 300000 });

      const stats = fs.statSync(filePath);
      const tamanoMb = stats.size / (1024 * 1024);

      const countResult = execSync(
        `${pgPassEnv} psql -h ${dbHost} -p ${dbPort} -U ${dbUser} -d ${dbName} -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public'"`,
        { shell: '/bin/bash' },
      ).toString().trim();

      const duracion = Math.round((Date.now() - startTime) / 1000);

      await this.backupRepo.update(backup.id, {
        estado: 'completado',
        tamano_mb: parseFloat(tamanoMb.toFixed(2)),
        duracion_segundos: duracion,
        tablas_respaldadas: parseInt(countResult) || 0,
      });

      this.logger.log(`Backup completado: ${nombre} (${tamanoMb.toFixed(2)} MB, ${duracion}s)`);
    } catch (err) {
      const duracion = Math.round((Date.now() - startTime) / 1000);
      await this.backupRepo.update(backup.id, {
        estado: 'fallido',
        error: err.message?.substring(0, 500),
        duracion_segundos: duracion,
      });
      this.logger.error(`Backup fallido: ${err.message}`);
    }

    return this.backupRepo.findOne({ where: { id: backup.id } }) as Promise<Backup>;
  }

  async eliminarBackup(id: number) {
    const backup = await this.backupRepo.findOne({ where: { id } });
    if (backup?.ruta_archivo && fs.existsSync(backup.ruta_archivo)) {
      fs.unlinkSync(backup.ruta_archivo);
    }
    await this.backupRepo.delete(id);
    return { eliminado: true };
  }

  async getConfig() {
    let config = await this.configRepo.findOne({ where: {} });
    if (!config) {
      config = await this.configRepo.save(this.configRepo.create({
        frecuencia: 'diario',
        hora_ejecucion: '02:00',
        retencion_dias: 30,
        max_backups: 10,
      }));
    }
    return config;
  }

  async updateConfig(data: Partial<BackupConfig>) {
    let config = await this.getConfig();
    await this.configRepo.update(config.id, data);
    return this.configRepo.findOne({ where: { id: config.id } });
  }

  @Cron(CronExpression.EVERY_DAY_AT_2AM)
  async backupAutomatico() {
    const config = await this.configRepo.findOne({ where: { activo: true } });
    if (!config) return;

    this.logger.log('Iniciando backup automático programado...');
    await this.ejecutarBackup('completo');
    await this.limpiarAntiguos(config.retencion_dias, config.max_backups);
  }

  private async limpiarAntiguos(retencionDias: number, maxBackups: number) {
    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() - retencionDias);

    const antiguos = await this.backupRepo.find({
      where: { created_at: LessThan(fechaLimite), estado: 'completado' },
    });

    for (const b of antiguos) {
      if (b.ruta_archivo && fs.existsSync(b.ruta_archivo)) {
        fs.unlinkSync(b.ruta_archivo);
      }
      await this.backupRepo.delete(b.id);
    }

    const total = await this.backupRepo.count({ where: { estado: 'completado' } });
    if (total > maxBackups) {
      const exceso = await this.backupRepo.find({
        where: { estado: 'completado' },
        order: { created_at: 'ASC' },
        take: total - maxBackups,
      });
      for (const b of exceso) {
        if (b.ruta_archivo && fs.existsSync(b.ruta_archivo)) {
          fs.unlinkSync(b.ruta_archivo);
        }
        await this.backupRepo.delete(b.id);
      }
    }

    this.logger.log(`Limpieza: ${antiguos.length} backups antiguos eliminados`);
  }
}
