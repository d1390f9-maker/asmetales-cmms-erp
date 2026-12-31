import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KpiDefinition, KpiSnapshot } from './kpi.entity';
import { KpiBuilderController } from './kpi-builder.controller';

@Module({
  imports: [TypeOrmModule.forFeature([KpiDefinition, KpiSnapshot])],
  controllers: [KpiBuilderController],
})
export class KpiBuilderModule {}
