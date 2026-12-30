import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigClave, ConfigValor, TamanoEmpresa, PlantillaSector } from './configuracion.entity';

const CAPAS_ORDEN: string[] = [
  'plataforma',
  'pais',
  'idioma',
  'sector',
  'plan',
  'empresa',
  'sede',
];

@Injectable()
export class ConfiguracionService {
  constructor(
    @InjectRepository(ConfigClave)
    private readonly claveRepo: Repository<ConfigClave>,
    @InjectRepository(ConfigValor)
    private readonly valorRepo: Repository<ConfigValor>,
    @InjectRepository(TamanoEmpresa)
    private readonly tamanoRepo: Repository<TamanoEmpresa>,
    @InjectRepository(PlantillaSector)
    private readonly plantillaRepo: Repository<PlantillaSector>,
  ) {}

  async findAllClaves() {
    return this.claveRepo.find({ order: { clave: 'ASC' } });
  }

  async findClave(clave: string) {
    const c = await this.claveRepo.findOne({ where: { clave } });
    if (!c) throw new NotFoundException(`Config clave '${clave}' no encontrada`);
    return c;
  }

  async resolver(clave: string, contexto: {
    pais?: string;
    idioma?: string;
    sector?: string;
    plan?: string;
    empresa_id?: string;
    sede_id?: string;
  }): Promise<any> {
    const def = await this.claveRepo.findOne({ where: { clave } });
    if (!def) return null;

    const refMap: Record<string, string | undefined> = {
      plataforma: undefined,
      pais: contexto.pais,
      idioma: contexto.idioma,
      sector: contexto.sector,
      plan: contexto.plan,
      empresa: contexto.empresa_id,
      sede: contexto.sede_id,
    };

    const valores = await this.valorRepo.find({ where: { clave } });

    let resultado = def.default_valor;
    let bloqueado = false;

    for (const capa of CAPAS_ORDEN) {
      if (bloqueado) break;
      if (!def.capas_permitidas.includes(capa)) continue;

      const refId = refMap[capa];
      const v = valores.find(
        (val) => val.capa === capa && (capa === 'plataforma' ? true : val.ref_id === refId),
      );

      if (v) {
        resultado = v.valor;
        if (v.bloqueado) bloqueado = true;
      }
    }

    return resultado;
  }

  async resolverMultiples(claves: string[], contexto: {
    pais?: string;
    idioma?: string;
    sector?: string;
    plan?: string;
    empresa_id?: string;
    sede_id?: string;
  }): Promise<Record<string, any>> {
    const result: Record<string, any> = {};
    for (const c of claves) {
      result[c] = await this.resolver(c, contexto);
    }
    return result;
  }

  async setValor(clave: string, capa: string, refId: string | null, valor: any, usuarioId?: string) {
    const def = await this.findClave(clave);
    if (!def.capas_permitidas.includes(capa)) {
      throw new Error(`La capa '${capa}' no está permitida para la clave '${clave}'`);
    }

    let existing = await this.valorRepo.findOne({
      where: { clave, capa, ref_id: refId || undefined },
    });

    if (existing) {
      existing.valor = valor;
      existing.actualizado_por = usuarioId || undefined;
      return this.valorRepo.save(existing);
    }

    return this.valorRepo.save(
      this.valorRepo.create({
        clave,
        capa,
        ref_id: refId || undefined,
        valor,
        actualizado_por: usuarioId,
      }),
    );
  }

  async findAllTamanos() {
    return this.tamanoRepo.find({ order: { orden: 'ASC' } });
  }

  // ── Plantillas sectoriales ───────────────────────

  async findAllPlantillas() {
    return this.plantillaRepo.find({ where: { estado: 'activo' }, order: { orden: 'ASC' } });
  }

  async findPlantilla(clave: string) {
    const p = await this.plantillaRepo.findOne({ where: { clave } });
    if (!p) throw new NotFoundException(`Plantilla '${clave}' no encontrada`);
    return p;
  }

  async createPlantilla(data: Partial<PlantillaSector>) {
    return this.plantillaRepo.save(this.plantillaRepo.create(data));
  }

  async updatePlantilla(clave: string, data: Partial<PlantillaSector>) {
    const p = await this.findPlantilla(clave);
    Object.assign(p, data);
    return this.plantillaRepo.save(p);
  }

  async aplicarPlantilla(clave: string, empresaId: string) {
    const plantilla = await this.findPlantilla(clave);
    for (const [k, v] of Object.entries(plantilla.config_defaults)) {
      await this.setValor(k, 'empresa', empresaId, v).catch(() => {});
    }
    return { aplicados: Object.keys(plantilla.config_defaults).length, modulos_recomendados: plantilla.modulos_recomendados };
  }

  async getContextoEmpresa(empresaId: string): Promise<Record<string, any>> {
    const valores = await this.valorRepo.find({
      where: [
        { capa: 'plataforma' },
        { capa: 'empresa', ref_id: empresaId },
      ],
    });

    const config: Record<string, any> = {};
    for (const v of valores) {
      config[v.clave] = v.valor;
    }
    return config;
  }
}
