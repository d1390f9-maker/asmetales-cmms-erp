import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, ParseIntPipe, NotFoundException, BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApprovalChain, ApprovalRequest } from './approval-chain.entity';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsArray } from 'class-validator';

class CreateChainDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsString() @IsNotEmpty() modulo: string;
  @IsArray() pasos: any[];
}

class SubmitRequestDto {
  @IsNumber() chain_id: number;
  @IsString() @IsNotEmpty() entidad_tipo: string;
  @IsNumber() entidad_id: number;
  @IsOptional() @IsNumber() monto?: number;
}

@Controller('approval-chains')
@UseGuards(JwtAuthGuard)
export class ApprovalChainsController {
  constructor(
    @InjectRepository(ApprovalChain) private readonly chainRepo: Repository<ApprovalChain>,
    @InjectRepository(ApprovalRequest) private readonly reqRepo: Repository<ApprovalRequest>,
  ) {}

  @Get()
  async listChains(@Req() req: any) {
    return this.chainRepo.find({ where: { empresa_id: req.user.empresa_id }, order: { nombre: 'ASC' } });
  }

  @Post()
  async createChain(@Body() dto: CreateChainDto, @Req() req: any) {
    return this.chainRepo.save(this.chainRepo.create({ empresa_id: req.user.empresa_id, ...dto }));
  }

  @Put(':id')
  async updateChain(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateChainDto> & { activo?: boolean }, @Req() req: any) {
    const chain = await this.chainRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!chain) throw new NotFoundException();
    Object.assign(chain, dto);
    return this.chainRepo.save(chain);
  }

  @Post('requests')
  async submitRequest(@Body() dto: SubmitRequestDto, @Req() req: any) {
    return this.reqRepo.save(this.reqRepo.create({
      empresa_id: req.user.empresa_id,
      solicitante_id: req.user.sub,
      ...dto,
    }));
  }

  @Get('requests')
  async listRequests(@Req() req: any) {
    return this.reqRepo.find({
      where: { empresa_id: req.user.empresa_id },
      order: { created_at: 'DESC' },
    });
  }

  @Get('requests/pending')
  async pendingForMe(@Req() req: any) {
    const all = await this.reqRepo.find({
      where: { empresa_id: req.user.empresa_id, estado: 'pendiente' },
      order: { created_at: 'ASC' },
    });
    return all;
  }

  @Post('requests/:id/approve')
  async approve(@Param('id', ParseIntPipe) id: number, @Body() body: { comentario?: string }, @Req() req: any) {
    const request = await this.reqRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!request) throw new NotFoundException();
    if (request.estado !== 'pendiente') throw new BadRequestException('Request is not pending');

    const chain = await this.chainRepo.findOne({ where: { id: request.chain_id } });
    if (!chain) throw new NotFoundException('Chain not found');

    request.historial = [
      ...request.historial,
      { paso: request.paso_actual, aprobador_id: req.user.sub, accion: 'aprobado', comentario: body.comentario, fecha: new Date().toISOString() },
    ];

    if (request.paso_actual >= chain.pasos.length) {
      request.estado = 'aprobado';
    } else {
      request.paso_actual += 1;
    }

    return this.reqRepo.save(request);
  }

  @Post('requests/:id/reject')
  async reject(@Param('id', ParseIntPipe) id: number, @Body() body: { comentario?: string }, @Req() req: any) {
    const request = await this.reqRepo.findOne({ where: { id, empresa_id: req.user.empresa_id } });
    if (!request) throw new NotFoundException();

    request.estado = 'rechazado';
    request.historial = [
      ...request.historial,
      { paso: request.paso_actual, aprobador_id: req.user.sub, accion: 'rechazado', comentario: body.comentario, fecha: new Date().toISOString() },
    ];

    return this.reqRepo.save(request);
  }
}
