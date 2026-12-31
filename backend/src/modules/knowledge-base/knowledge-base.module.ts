import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KbArticle, KbCategory } from './kb-article.entity';
import { KnowledgeBaseController } from './knowledge-base.controller';

@Module({
  imports: [TypeOrmModule.forFeature([KbArticle, KbCategory])],
  controllers: [KnowledgeBaseController],
})
export class KnowledgeBaseModule {}
