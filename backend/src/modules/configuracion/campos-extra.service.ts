import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CampoExtraDefinicion, CampoExtraValor } from './campos-extra.entity';

const ENTIDADES_VALIDAS = [
  'activos', 'ordenes_trabajo', 'clientes', 'inventario',
  'cotizaciones', 'facturas', 'compras', 'proyectos',
  'ordenes_servicio', 'empleados',
];

const TIPOS_VALIDOS = ['texto', 'numero', 'fecha', 'booleano', 'lista', 'multilinea'];

@Injectable()
export class CamposExtraService {
  constructor(
    @InjectRepository(CampoExtraDefinicion)
    private readonly defRepo: Repository<CampoExtraDefinicion>,
    @InjectRepository(CampoExtraValor)
    private readonly valRepo: Repository<CampoExtraValor>,
  ) {}

  async findDefiniciones(empresaId: string, entidad?: string) {
    const where: any = { empresa_id: empresaId, activo: true };
    if (entidad) where.entidad = entidad;
    return this.defRepo.find({ where, order: { entidad: 'ASC', orden: 'ASC' } });
  }

  async createDefinicion(empresaId: string, data: Partial<CampoExtraDefinicion>) {
    if (!data.entidad || !ENTIDADES_VALIDAS.includes(data.entidad))
      throw new BadRequestException(`Entidad inválida. Válidas: ${ENTIDADES_VALIDAS.join(', ')}`);
    if (data.tipo && !TIPOS_VALIDOS.includes(data.tipo))
      throw new BadRequestException(`Tipo inválido. Válidos: ${TIPOS_VALIDOS.join(', ')}`);

    return this.defRepo.save(this.defRepo.create({ ...data, empresa_id: empresaId }));
  }

  async updateDefinicion(empresaId: string, id: string, data: Partial<CampoExtraDefinicion>) {
    const def = await this.defRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!def) throw new NotFoundException('Campo no encontrado');
    Object.assign(def, data);
    return this.defRepo.save(def);
  }

  async deleteDefinicion(empresaId: string, id: string) {
    const def = await this.defRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!def) throw new NotFoundException('Campo no encontrado');
    def.activo = false;
    return this.defRepo.save(def);
  }

  async getValores(empresaId: string, entidad: string, entidadId: string) {
    const defs = await this.defRepo.find({
      where: { empresa_id: empresaId, entidad, activo: true },
      order: { orden: 'ASC' },
    });

    const vals = await this.valRepo.find({
      where: { empresa_id: empresaId, entidad, entidad_id: entidadId },
    });

    return defs.map(d => ({
      campo_id: d.id,
      clave: d.clave,
      etiqueta: d.etiqueta,
      tipo: d.tipo,
      opciones: d.opciones,
      requerido: d.requerido,
      valor: vals.find(v => v.campo_id === d.id)?.valor ?? null,
    }));
  }

  async setValores(empresaId: string, entidad: string, entidadId: string, valores: { campo_id: string; valor: any }[]) {
    for (const { campo_id, valor } of valores) {
      let existing = await this.valRepo.findOne({
        where: { empresa_id: empresaId, entidad, entidad_id: entidadId, campo_id },
      });
      if (existing) {
        existing.valor = valor;
        await this.valRepo.save(existing);
      } else {
        await this.valRepo.save(this.valRepo.create({
          empresa_id: empresaId,
          entidad,
          entidad_id: entidadId,
          campo_id,
          valor,
        }));
      }
    }
    return { guardados: valores.length };
  }
}
