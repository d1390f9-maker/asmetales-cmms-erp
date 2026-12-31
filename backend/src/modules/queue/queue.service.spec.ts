jest.mock('@nestjs/bullmq', () => ({
  InjectQueue: () => () => {},
  Processor: () => () => {},
  WorkerHost: class {},
}));
jest.mock('bullmq', () => ({ Queue: class {}, Job: class {} }));

import { QueueService, QUEUE_NAMES } from './queue.service';

const mockQueue = () => ({
  add: jest.fn().mockResolvedValue({ id: 'job-1' }),
  getWaitingCount: jest.fn().mockResolvedValue(2),
  getActiveCount: jest.fn().mockResolvedValue(1),
  getCompletedCount: jest.fn().mockResolvedValue(10),
  getFailedCount: jest.fn().mockResolvedValue(0),
  getDelayedCount: jest.fn().mockResolvedValue(3),
  name: '',
});

describe('QueueService', () => {
  let service: QueueService;
  let emailQ: ReturnType<typeof mockQueue>;
  let backupQ: ReturnType<typeof mockQueue>;
  let exportQ: ReturnType<typeof mockQueue>;
  let notifQ: ReturnType<typeof mockQueue>;

  beforeEach(() => {
    emailQ = mockQueue();
    emailQ.name = QUEUE_NAMES.EMAIL;
    backupQ = mockQueue();
    backupQ.name = QUEUE_NAMES.BACKUP;
    exportQ = mockQueue();
    exportQ.name = QUEUE_NAMES.EXPORT;
    notifQ = mockQueue();
    notifQ.name = QUEUE_NAMES.NOTIFICATION;

    service = new QueueService(emailQ as any, backupQ as any, exportQ as any, notifQ as any);
  });

  it('addEmail enqueues with retry config', async () => {
    const result = await service.addEmail({ to: 'x@y.com', tipo: 'bienvenida' });
    expect(emailQ.add).toHaveBeenCalledWith('send', { to: 'x@y.com', tipo: 'bienvenida' }, expect.objectContaining({
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
    }));
    expect(result).toEqual({ id: 'job-1' });
  });

  it('addBackup enqueues a backup job', async () => {
    await service.addBackup({ tipo: 'completo' });
    expect(backupQ.add).toHaveBeenCalledWith('run', { tipo: 'completo' }, expect.objectContaining({ attempts: 2 }));
  });

  it('addExport enqueues an export job', async () => {
    await service.addExport({
      modulo: 'activos_cmms',
      empresa_id: 'e1',
      formato: 'excel',
      usuario_id: 'u1',
      usuario_email: 'u@x.com',
    });
    expect(exportQ.add).toHaveBeenCalledWith('generate', expect.objectContaining({ modulo: 'activos_cmms' }), expect.any(Object));
  });

  it('addNotificationCheck enqueues a notification job', async () => {
    await service.addNotificationCheck('emp-123');
    expect(notifQ.add).toHaveBeenCalledWith('check', { empresa_id: 'emp-123' }, expect.any(Object));
  });

  it('getQueueStats returns stats for all queues', async () => {
    const stats = await service.getQueueStats();
    expect(stats).toHaveLength(4);
    expect(stats[0]).toEqual(expect.objectContaining({
      name: QUEUE_NAMES.EMAIL,
      waiting: 2,
      active: 1,
      completed: 10,
      failed: 0,
      delayed: 3,
    }));
  });
});
