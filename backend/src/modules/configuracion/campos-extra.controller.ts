import {
  Controller, Get, Post, Put, Delete,
  Body, Param, Query, UseGuards, Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CamposExtraService } from './campos-extra.service';

@ApiTags('Campos Extra')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('campos-extra')
export class CamposExtraController {
  constructor(private readonly service: CamposExtraService) {}

  @Get('definiciones')
  @ApiOperation({ summary: 'Listar definiciones de campos extra para la empresa del usuario' })
  findDefiniciones(@Request() req: any, @Query('entidad') entidad?: string) {
    return this.service.findDefiniciones(req.user.empresa_id, entidad);
  }

  @Post('definiciones')
  @ApiOperation({ summary: 'Crear definición de campo extra' })
  createDefinicion(@Request() req: any, @Body() body: any) {
    return this.service.createDefinicion(req.user.empresa_id, body);
  }

  @Put('definiciones/:id')
  @ApiOperation({ summary: 'Actualizar definición de campo extra' })
  updateDefinicion(@Request() req: any, @Param('id') id: string, @Body() body: any) {
    return this.service.updateDefinicion(req.user.empresa_id, id, body);
  }

  @Delete('definiciones/:id')
  @ApiOperation({ summary: 'Desactivar campo extra' })
  deleteDefinicion(@Request() req: any, @Param('id') id: string) {
    return this.service.deleteDefinicion(req.user.empresa_id, id);
  }

  @Get(':entidad/:entidadId')
  @ApiOperation({ summary: 'Obtener valores de campos extra para una entidad' })
  getValores(
    @Request() req: any,
    @Param('entidad') entidad: string,
    @Param('entidadId') entidadId: string,
  ) {
    return this.service.getValores(req.user.empresa_id, entidad, entidadId);
  }

  @Put(':entidad/:entidadId')
  @ApiOperation({ summary: 'Guardar valores de campos extra' })
  setValores(
    @Request() req: any,
    @Param('entidad') entidad: string,
    @Param('entidadId') entidadId: string,
    @Body() body: { valores: { campo_id: string; valor: any }[] },
  ) {
    return this.service.setValores(req.user.empresa_id, entidad, entidadId, body.valores);
  }
}
