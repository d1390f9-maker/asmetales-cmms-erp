import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { DataSource } from 'typeorm';
import { ExportJobData, QUEUE_NAMES } from '../queue.service';
import { StorageService } from '../../storage/storage.service';

@Processor(QUEUE_NAMES.EXPORT)
export class ExportProcessor extends WorkerHost {
  private readonly log = new Logger(ExportProcessor.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly storage: StorageService,
  ) {
    super();
  }

  async process(job: Job<ExportJobData>): Promise<any> {
    const { modulo, empresa_id, formato, usuario_id } = job.data;
    this.log.log(`Export job ${job.id} — ${modulo} ${formato} for tenant ${empresa_id}`);

    const rows = await this.dataSource.query(
      `SELECT * FROM ${this.sanitizeTable(modulo)} WHERE empresa_id = $1 LIMIT 50000`,
      [empresa_id],
    );

    if (!rows.length) {
      return { rows: 0, key: null };
    }

    let buffer: Buffer;
    let contentType: string;
    let ext: string;

    if (formato === 'csv') {
      const headers = Object.keys(rows[0]);
      const lines = [headers.join(',')];
      for (const row of rows) {
        lines.push(headers.map((h) => JSON.stringify(row[h] ?? '')).join(','));
      }
      buffer = Buffer.from(lines.join('\n'), 'utf-8');
      contentType = 'text/csv';
      ext = 'csv';
    } else {
      const ExcelJS = await import('exceljs');
      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet(modulo);
      const headers = Object.keys(rows[0]);
      ws.addRow(headers);
      for (const row of rows) {
        ws.addRow(headers.map((h) => row[h]));
      }
      buffer = Buffer.from(await wb.xlsx.writeBuffer());
      contentType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      ext = 'xlsx';
    }

    const key = this.storage.buildKey(empresa_id, `export_${modulo}.${ext}`);
    await this.storage.upload(key, buffer, contentType);

    this.log.log(`Export completed: ${rows.length} rows → ${key}`);
    return { rows: rows.length, key, formato };
  }

  private sanitizeTable(modulo: string): string {
    return modulo.replace(/[^a-z0-9_]/gi, '');
  }
}
