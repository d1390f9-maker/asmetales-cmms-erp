import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { EmailService } from '../../email/email.service';
import { EmailJobData, QUEUE_NAMES } from '../queue.service';

@Processor(QUEUE_NAMES.EMAIL)
export class EmailProcessor extends WorkerHost {
  private readonly log = new Logger(EmailProcessor.name);

  constructor(private readonly emailService: EmailService) {
    super();
  }

  async process(job: Job<EmailJobData>): Promise<any> {
    this.log.log(`Processing email job ${job.id} → ${job.data.tipo} to ${job.data.to}`);
    const result = await this.emailService.sendEmail(job.data);
    if (!result.sent) {
      throw new Error(result.error || 'Email send failed');
    }
    return { sent: true, to: job.data.to };
  }
}
