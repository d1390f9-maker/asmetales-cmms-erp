import { Controller, Get, Post, Put, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { CaracterizacionService } from './caracterizacion.service';

@ApiTags('Caracterización Equipos')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@RequiereModulo('inspecciones')
@Controller('caracterizacion')
export class CaracterizacionController {
  constructor(private readonly service: CaracterizacionService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.service.findAll(req.user.empresa_id);
  }

  @Get('resumen')
  getResumen(@Req() req: any) {
    return this.service.getResumen(req.user.empresa_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.service.findOne(id, req.user.empresa_id);
  }

  @Post()
  create(@Body() body: any, @Req() req: any) {
    return this.service.create(req.user.empresa_id, body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.service.remove(id, req.user.empresa_id);
  }
}
