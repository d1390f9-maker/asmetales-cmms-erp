import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivoFijo, Depreciacion } from './activos-fijos.entity';

@Injectable()
export class ActivosFijosService {
  constructor(
    @InjectRepository(ActivoFijo) private activoRepo: Repository<ActivoFijo>,
    @InjectRepository(Depreciacion) private depRepo: Repository<Depreciacion>,
  ) {}

  findAll(empresaId: string) {
    return this.activoRepo.find({ where: { empresa_id: empresaId }, order: { codigo: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const a = await this.activoRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!a) throw new NotFoundException('Activo fijo no encontrado');
    return a;
  }

  async create(empresaId: string, dto: Partial<ActivoFijo>) {
    const activo = this.activoRepo.create({
      ...dto,
      empresa_id: empresaId,
      valor_en_libros: (dto.valor_adquisicion || 0) - (dto.valor_residual || 0),
      fecha_inicio_depreciacion: dto.fecha_inicio_depreciacion || dto.fecha_adquisicion,
    });
    return this.activoRepo.save(activo);
  }

  async update(id: string, empresaId: string, dto: Partial<ActivoFijo>) {
    await this.findOne(id, empresaId);
    await this.activoRepo.update({ id, empresa_id: empresaId }, dto);
    return this.findOne(id, empresaId);
  }

  async darDeBaja(id: string, empresaId: string, motivo: string, fecha?: string) {
    const activo = await this.findOne(id, empresaId);
    activo.estado = 'baja';
    activo.motivo_baja = motivo;
    activo.fecha_baja = fecha || new Date().toISOString().slice(0, 10);
    return this.activoRepo.save(activo);
  }

  async depreciar(empresaId: string, anio: number, mes: number) {
    const activos = await this.activoRepo.find({
      where: { empresa_id: empresaId, estado: 'activo' },
    });

    const resultados: Depreciacion[] = [];

    for (const activo of activos) {
      const yaExiste = await this.depRepo.findOne({
        where: { empresa_id: empresaId, activo_fijo_id: activo.id, anio, mes },
      });
      if (yaExiste) continue;

      const base = Number(activo.valor_adquisicion) - Number(activo.valor_residual);
      const depMensual = base / activo.vida_util_meses;

      const acumuladaAnterior = Number(activo.depreciacion_acumulada);
      const limiteDepreciacion = base;

      if (acumuladaAnterior >= limiteDepreciacion) continue;

      const depEfectiva = Math.min(depMensual, limiteDepreciacion - acumuladaAnterior);
      const nuevaAcumulada = acumuladaAnterior + depEfectiva;
      const nuevoValorLibros = Number(activo.valor_adquisicion) - nuevaAcumulada;

      const dep = this.depRepo.create({
        empresa_id: empresaId,
        activo_fijo_id: activo.id,
        anio,
        mes,
        valor_depreciacion: Math.round(depEfectiva),
        depreciacion_acumulada: Math.round(nuevaAcumulada),
        valor_en_libros: Math.round(nuevoValorLibros),
      });
      await this.depRepo.save(dep);
      resultados.push(dep);

      activo.depreciacion_acumulada = Math.round(nuevaAcumulada) as any;
      activo.valor_en_libros = Math.round(nuevoValorLibros) as any;
      await this.activoRepo.save(activo);
    }

    return { periodo: `${anio}-${String(mes).padStart(2, '0')}`, activos_depreciados: resultados.length, detalles: resultados };
  }

  async historialDepreciacion(activoId: string, empresaId: string) {
    return this.depRepo.find({
      where: { empresa_id: empresaId, activo_fijo_id: activoId },
      order: { anio: 'ASC', mes: 'ASC' },
    });
  }

  async resumen(empresaId: string) {
    const activos = await this.activoRepo.find({ where: { empresa_id: empresaId } });
    const totalAdquisicion = activos.reduce((s, a) => s + Number(a.valor_adquisicion), 0);
    const totalDepAcumulada = activos.reduce((s, a) => s + Number(a.depreciacion_acumulada), 0);
    const totalValorLibros = activos.reduce((s, a) => s + Number(a.valor_en_libros), 0);
    const activosActivos = activos.filter(a => a.estado === 'activo').length;
    const activosBaja = activos.filter(a => a.estado === 'baja').length;

    const porCategoria = activos.reduce((acc, a) => {
      if (!acc[a.categoria]) acc[a.categoria] = { cantidad: 0, valor_adquisicion: 0, valor_libros: 0 };
      acc[a.categoria].cantidad++;
      acc[a.categoria].valor_adquisicion += Number(a.valor_adquisicion);
      acc[a.categoria].valor_libros += Number(a.valor_en_libros);
      return acc;
    }, {} as Record<string, any>);

    return { total_activos: activos.length, activos_activos: activosActivos, activos_baja: activosBaja, totalAdquisicion, totalDepAcumulada, totalValorLibros, porCategoria };
  }
}
