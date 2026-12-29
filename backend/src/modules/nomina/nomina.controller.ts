import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { NominaService } from './nomina.service';
import { CreateEmpleadoDto, CreateNominaDto, UpdateDetalleNominaDto } from './dto/create-nomina.dto';

@ApiTags('Nómina')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('nomina')
@RequiereModulo('nomina')
@Controller('nomina')
export class NominaController {
  constructor(private readonly service: NominaService) {}

  @Get('empleados')
  @ApiOperation({ summary: 'Listar empleados' })
  findAllEmpleados(@Req() req: any) {
    return this.service.findAllEmpleados(req.user.empresa_id);
  }

  @Get('empleados/:id')
  @ApiOperation({ summary: 'Obtener empleado' })
  findEmpleado(@Param('id') id: string, @Req() req: any) {
    return this.service.findEmpleado(id, req.user.empresa_id);
  }

  @Post('empleados')
  @ApiOperation({ summary: 'Crear empleado' })
  createEmpleado(@Body() dto: CreateEmpleadoDto, @Req() req: any) {
    return this.service.createEmpleado(req.user.empresa_id, dto);
  }

  @Put('empleados/:id')
  @ApiOperation({ summary: 'Actualizar empleado' })
  updateEmpleado(@Param('id') id: string, @Body() dto: Partial<CreateEmpleadoDto>, @Req() req: any) {
    return this.service.updateEmpleado(id, req.user.empresa_id, dto);
  }

  @Delete('empleados/:id')
  @ApiOperation({ summary: 'Eliminar empleado' })
  deleteEmpleado(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteEmpleado(id, req.user.empresa_id);
  }

  @Get('liquidaciones')
  @ApiOperation({ summary: 'Listar nóminas' })
  findAllNominas(@Req() req: any) {
    return this.service.findAllNominas(req.user.empresa_id);
  }

  @Post('liquidar')
  @ApiOperation({ summary: 'Crear y liquidar nómina (genera detalle para todos los empleados activos)' })
  createNomina(@Body() dto: CreateNominaDto, @Req() req: any) {
    return this.service.createNomina(req.user.empresa_id, dto);
  }

  @Get('liquidaciones/:id/detalle')
  @ApiOperation({ summary: 'Detalle de nómina por empleado' })
  getDetalle(@Param('id') id: string, @Req() req: any) {
    return this.service.getDetalleNomina(id, req.user.empresa_id);
  }

  @Put('detalle/:id')
  @ApiOperation({ summary: 'Ajustar detalle de un empleado (días, horas extras, otros)' })
  updateDetalle(@Param('id') id: string, @Body() dto: UpdateDetalleNominaDto, @Req() req: any) {
    return this.service.updateDetalle(id, req.user.empresa_id, dto);
  }

  @Post('liquidaciones/:id/aprobar')
  @ApiOperation({ summary: 'Aprobar nómina' })
  aprobarNomina(@Param('id') id: string, @Req() req: any) {
    return this.service.aprobarNomina(id, req.user.empresa_id);
  }
}
