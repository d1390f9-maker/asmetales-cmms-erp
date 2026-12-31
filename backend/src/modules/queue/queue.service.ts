import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

export const QUEUE_NAMES = {
  EMAIL: 'email',
  BACKUP: 'backup',
  EXPORT: 'export',
  NOTIFICATION: 'notification',
} as const;

export interface EmailJobData {
  to: string | string[];
  tipo: string;
  variables?: Record<string, string>;
  empresa_id?: string;
  subject?: string;
  html?: string;
}

export interface BackupJobData {
  tipo: 'completo' | 'incremental';
  empresa_id?: string;
}

export interface ExportJobData {
  modulo: string;
  empresa_id: string;
  formato: 'excel' | 'csv';
  usuario_id: string;
  usuario_email: string;
}

@Injectable()
export class QueueService {
  private readonly log = new Logger(QueueService.name);

  constructor(
    @InjectQueue(QUEUE_NAMES.EMAIL) private readonly emailQueue: Queue,
    @InjectQueue(QUEUE_NAMES.BACKUP) private readonly backupQueue: Queue,
    @InjectQueue(QUEUE_NAMES.EXPORT) private readonly exportQueue: Queue,
    @InjectQueue(QUEUE_NAMES.NOTIFICATION) private readonly notificationQueue: Queue,
  ) {
    this.log.log('Queue service initialized');
  }

  async addEmail(data: EmailJobData, opts?: { priority?: number; delay?: number }) {
    return this.emailQueue.add('send', data, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
      removeOnComplete: 100,
      removeOnFail: 500,
      ...opts,
    });
  }

  async addBackup(data: BackupJobData) {
    return this.backupQueue.add('run', data, {
      attempts: 2,
      backoff: { type: 'fixed', delay: 30000 },
      removeOnComplete: 50,
      removeOnFail: 100,
    });
  }

  async addExport(data: ExportJobData) {
    return this.exportQueue.add('generate', data, {
      attempts: 2,
      backoff: { type: 'fixed', delay: 10000 },
      removeOnComplete: 200,
      removeOnFail: 100,
    });
  }

  async addNotificationCheck(empresa_id: string) {
    return this.notificationQueue.add(
      'check',
      { empresa_id },
      {
        attempts: 2,
        removeOnComplete: 50,
        removeOnFail: 100,
      },
    );
  }

  async getQueueStats() {
    const queues = [this.emailQueue, this.backupQueue, this.exportQueue, this.notificationQueue];
    const stats = await Promise.all(
      queues.map(async (q) => ({
        name: q.name,
        waiting: await q.getWaitingCount(),
        active: await q.getActiveCount(),
        completed: await q.getCompletedCount(),
        failed: await q.getFailedCount(),
        delayed: await q.getDelayedCount(),
      })),
    );
    return stats;
  }
}
