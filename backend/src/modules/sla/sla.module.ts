import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SlaDefinition, SlaIncident } from './sla.entity';
import { SlaController } from './sla.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SlaDefinition, SlaIncident])],
  controllers: [SlaController],
})
export class SlaModule {}
