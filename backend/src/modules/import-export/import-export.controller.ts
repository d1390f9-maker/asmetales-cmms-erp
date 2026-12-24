import { Controller, Get, Post, Param, Res, UseGuards, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ImportExportService } from './import-export.service';
import { Response } from 'express';

@ApiTags('Import/Export')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('import-export')
export class ImportExportController {
  constructor(private readonly service: ImportExportService) {}

  @Get('modulos')
  @ApiOperation({ summary: 'Listar módulos disponibles para import/export' })
  getModulos() {
    return this.service.getModulosDisponibles();
  }

  @Get('exportar/:modulo/excel')
  @ApiOperation({ summary: 'Exportar módulo a Excel' })
  exportarExcel(@Param('modulo') modulo: string, @CurrentUser('empresa_id') eid: number, @Res() res: Response) {
    return this.service.exportarExcel(modulo, eid, res);
  }

  @Get('exportar/:modulo/csv')
  @ApiOperation({ summary: 'Exportar módulo a CSV' })
  exportarCSV(@Param('modulo') modulo: string, @CurrentUser('empresa_id') eid: number, @Res() res: Response) {
    return this.service.exportarCSV(modulo, eid, res);
  }

  @Get('plantilla/:modulo')
  @ApiOperation({ summary: 'Descargar plantilla Excel para importación' })
  getPlantilla(@Param('modulo') modulo: string, @Res() res: Response) {
    return this.service.getPlantilla(modulo, res);
  }

  @Post('importar/:modulo')
  @ApiOperation({ summary: 'Importar datos desde Excel' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  async importar(
    @Param('modulo') modulo: string,
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser('empresa_id') eid: number,
  ) {
    if (!file) throw new BadRequestException('Archivo requerido');
    if (!file.originalname.match(/\.(xlsx|xls)$/i)) {
      throw new BadRequestException('Solo se permiten archivos Excel (.xlsx, .xls)');
    }
    return this.service.importarExcel(modulo, eid, file.buffer);
  }
}
