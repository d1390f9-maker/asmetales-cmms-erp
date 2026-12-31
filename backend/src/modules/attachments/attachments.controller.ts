import { Controller, Get, Post, Delete, Param, Query, Req, Res, UseGuards, UseInterceptors, UploadedFile, ParseIntPipe, BadRequestException, NotFoundException, StreamableFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attachment } from './attachment.entity';
import { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';

const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/gif', 'image/webp',
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'text/csv', 'text/plain',
]);

@Controller('attachments')
@UseGuards(JwtAuthGuard)
export class AttachmentsController {
  constructor(
    @InjectRepository(Attachment)
    private readonly repo: Repository<Attachment>,
  ) {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
  }

  @Get()
  async list(
    @Req() req: any,
    @Query('entidad_tipo') entidadTipo: string,
    @Query('entidad_id') entidadId: string,
  ) {
    const empresaId = req.user.empresa_id;
    const where: any = { empresa_id: empresaId };
    if (entidadTipo) where.entidad_tipo = entidadTipo;
    if (entidadId) where.entidad_id = parseInt(entidadId, 10);
    return this.repo.find({ where, order: { created_at: 'DESC' } });
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_SIZE } }))
  async upload(
    @UploadedFile() file: any,
    @Req() req: any,
  ) {
    if (!file) throw new BadRequestException('No se recibió archivo');
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      throw new BadRequestException(`Tipo de archivo no permitido: ${file.mimetype}`);
    }

    const entidadTipo = req.body.entidad_tipo;
    const entidadId = parseInt(req.body.entidad_id, 10);
    if (!entidadTipo || !entidadId) {
      throw new BadRequestException('entidad_tipo y entidad_id son requeridos');
    }

    const ext = path.extname(file.originalname) || '';
    const hash = crypto.randomBytes(16).toString('hex');
    const nombreArchivo = `${hash}${ext}`;
    const subdir = path.join(UPLOAD_DIR, req.user.empresa_id);
    if (!fs.existsSync(subdir)) fs.mkdirSync(subdir, { recursive: true });

    const filePath = path.join(subdir, nombreArchivo);
    fs.writeFileSync(filePath, file.buffer);

    const attachment = this.repo.create({
      empresa_id: req.user.empresa_id,
      entidad_tipo: entidadTipo,
      entidad_id: entidadId,
      nombre_original: file.originalname,
      nombre_archivo: nombreArchivo,
      mime_type: file.mimetype,
      tamano: file.size,
      ruta: filePath,
      subido_por: req.user.nombre || req.user.email,
    });

    return this.repo.save(attachment);
  }

  @Get(':id/download')
  async download(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
    @Res({ passthrough: true }) res: Response,
  ) {
    const att = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!att) throw new NotFoundException('Archivo no encontrado');
    if (!fs.existsSync(att.ruta)) throw new NotFoundException('Archivo no encontrado en disco');

    res.set({
      'Content-Type': att.mime_type,
      'Content-Disposition': `attachment; filename="${encodeURIComponent(att.nombre_original)}"`,
    });

    const stream = fs.createReadStream(att.ruta);
    return new StreamableFile(stream);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    const att = await this.repo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!att) throw new NotFoundException('Archivo no encontrado');

    if (fs.existsSync(att.ruta)) fs.unlinkSync(att.ruta);
    await this.repo.remove(att);
    return { deleted: true };
  }
}
