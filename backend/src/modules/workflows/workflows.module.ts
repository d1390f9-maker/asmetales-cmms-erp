import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workflow, WorkflowLog } from './workflow.entity';
import { WorkflowsController } from './workflows.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Workflow, WorkflowLog])],
  controllers: [WorkflowsController],
})
export class WorkflowsModule {}
