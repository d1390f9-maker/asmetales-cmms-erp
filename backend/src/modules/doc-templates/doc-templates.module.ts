import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocTemplate } from './doc-template.entity';
import { DocTemplatesController } from './doc-templates.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DocTemplate])],
  controllers: [DocTemplatesController],
})
export class DocTemplatesModule {}
