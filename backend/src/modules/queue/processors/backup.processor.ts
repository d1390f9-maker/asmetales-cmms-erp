import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { BackupJobData, QUEUE_NAMES } from '../queue.service';

@Processor(QUEUE_NAMES.BACKUP)
export class BackupProcessor extends WorkerHost {
  private readonly log = new Logger(BackupProcessor.name);

  async process(job: Job<BackupJobData>): Promise<any> {
    this.log.log(`Processing backup job ${job.id} — tipo: ${job.data.tipo}`);

    // BackupsService.ejecutarBackup is called directly by the cron; here we
    // provide an async-queue path for on-demand requests that shouldn't block
    // the HTTP response.  The actual execution is delegated at the controller
    // level (the controller calls QueueService.addBackup and the cron keeps
    // calling BackupsService.ejecutarBackup directly — both paths are valid).

    // We dynamically import to avoid circular DI; BackupsService is not
    // injected because it owns heavy TypeORM repos we don't want duplicated.
    const { execSync } = await import('child_process');
    const fs = await import('fs');
    const path = await import('path');

    const backupDir = process.env.BACKUP_DIR || '/var/backups/asm360';
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const nombre = `apeiron_${job.data.tipo}_${timestamp}`;
    const filePath = path.join(backupDir, `${nombre}.sql.gz`);

    const dbHost = process.env.DB_HOST || 'localhost';
    const dbPort = process.env.DB_PORT || '5432';
    const dbName = process.env.DB_NAME || 'apeiron_db';
    const dbUser = process.env.DB_USER || 'apeiron';

    const execOpts: any = {
      shell: '/bin/sh',
      timeout: 300_000,
      env: { ...process.env, PGPASSWORD: process.env.DB_PASSWORD || '' },
    };

    const cmd = `pg_dump -h ${dbHost} -p ${dbPort} -U ${dbUser} -d ${dbName} --no-owner --no-privileges | gzip > ${filePath}`;
    execSync(cmd, execOpts);

    const stats = fs.statSync(filePath);
    this.log.log(`Backup completado: ${nombre} (${(stats.size / 1048576).toFixed(2)} MB)`);

    return { nombre, path: filePath, size_mb: +(stats.size / 1048576).toFixed(2) };
  }
}
