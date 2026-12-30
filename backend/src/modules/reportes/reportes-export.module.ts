import { Module } from '@nestjs/common';
import { ReportesExportController } from './reportes.controller';

@Module({
  controllers: [ReportesExportController],
})
export class ReportesExportModule {}
