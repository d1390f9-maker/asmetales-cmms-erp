import { Global, Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { QueueService, QUEUE_NAMES } from './queue.service';
import { QueueController } from './queue.controller';
import { EmailProcessor } from './processors/email.processor';
import { BackupProcessor } from './processors/backup.processor';
import { ExportProcessor } from './processors/export.processor';
import { EmailModule } from '../email/email.module';

@Global()
@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || undefined,
        maxRetriesPerRequest: null,
      },
    }),
    BullModule.registerQueue(
      { name: QUEUE_NAMES.EMAIL },
      { name: QUEUE_NAMES.BACKUP },
      { name: QUEUE_NAMES.EXPORT },
      { name: QUEUE_NAMES.NOTIFICATION },
    ),
    EmailModule,
  ],
  controllers: [QueueController],
  providers: [QueueService, EmailProcessor, BackupProcessor, ExportProcessor],
  exports: [QueueService],
})
export class QueueModule {}
