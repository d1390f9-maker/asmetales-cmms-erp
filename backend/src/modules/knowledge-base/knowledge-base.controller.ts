import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, UseGuards, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { KbArticle, KbCategory } from './kb-article.entity';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsBoolean, IsArray } from 'class-validator';

class CreateCategoryDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsString() color?: string;
}

class CreateArticleDto {
  @IsString() @IsNotEmpty() titulo: string;
  @IsString() @IsNotEmpty() contenido: string;
  @IsOptional() @IsNumber() categoria_id?: number;
  @IsOptional() @IsString() estado?: string;
  @IsOptional() @IsArray() tags?: string[];
  @IsOptional() @IsBoolean() es_publico?: boolean;
}

@Controller('knowledge-base')
@UseGuards(JwtAuthGuard)
@RequiereModulo('knowledge-base')
export class KnowledgeBaseController {
  constructor(
    @InjectRepository(KbArticle) private readonly articleRepo: Repository<KbArticle>,
    @InjectRepository(KbCategory) private readonly catRepo: Repository<KbCategory>,
  ) {}

  @Get('categories')
  async listCategories(@Req() req: any) {
    return this.catRepo.find({ where: { empresa_id: req.user.empresa_id }, order: { orden: 'ASC' } });
  }

  @Post('categories')
  async createCategory(@Body() dto: CreateCategoryDto, @Req() req: any) {
    return this.catRepo.save(this.catRepo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Delete('categories/:id')
  async deleteCategory(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const cat = await this.catRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!cat) throw new NotFoundException();
    await this.catRepo.remove(cat);
    return { deleted: true };
  }

  @Get('articles')
  async listArticles(@Req() req: any, @Query('categoria') categoria?: string, @Query('q') q?: string) {
    const where: any = { empresa_id: req.user.empresa_id };
    if (categoria) where.categoria_id = parseInt(categoria);
    if (q) where.titulo = Like(`%${q}%`);
    return this.articleRepo.find({ where, order: { updated_at: 'DESC' } });
  }

  @Get('articles/:id')
  async getArticle(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const article = await this.articleRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!article) throw new NotFoundException();
    article.vistas += 1;
    await this.articleRepo.save(article);
    return article;
  }

  @Post('articles')
  async createArticle(@Body() dto: CreateArticleDto, @Req() req: any) {
    return this.articleRepo.save(this.articleRepo.create({
      empresa_id: req.user.empresa_id,
      autor: req.user.nombre || req.user.email,
      ...dto,
    }));
  }

  @Put('articles/:id')
  async updateArticle(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateArticleDto>, @Req() req: any) {
    const article = await this.articleRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!article) throw new NotFoundException();
    Object.assign(article, dto);
    return this.articleRepo.save(article);
  }

  @Delete('articles/:id')
  async deleteArticle(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const article = await this.articleRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!article) throw new NotFoundException();
    await this.articleRepo.remove(article);
    return { deleted: true };
  }
}
