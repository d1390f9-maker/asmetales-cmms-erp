import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistroFalla } from '../fallas/falla.entity';

export interface ClasificacionResult {
  texto_original: string;
  componente_sugerido: string;
  modo_falla_sugerido: string;
  severidad_sugerida: string;
  confianza: number;
  palabras_clave: string[];
}

const KEYWORD_RULES: { keywords: string[]; componente: string; modo: string; severidad: string }[] = [
  { keywords: ['aceite', 'lubricante', 'fuga', 'goteo', 'hidráulico'], componente: 'Sistema hidráulico', modo: 'Fuga de fluido', severidad: 'alta' },
  { keywords: ['motor', 'arranque', 'enciende', 'potencia', 'rpm'], componente: 'Motor', modo: 'Falla de motor', severidad: 'alta' },
  { keywords: ['cadena', 'oruga', 'tracción', 'descarrilar'], componente: 'Tren de rodaje', modo: 'Desgaste mecánico', severidad: 'media' },
  { keywords: ['rotor', 'volteo', 'giro', 'eje', 'rodamiento'], componente: 'Rotor', modo: 'Falla de rotor', severidad: 'alta' },
  { keywords: ['eléctric', 'cable', 'sensor', 'plc', 'cortocircuito', 'batería'], componente: 'Sistema eléctrico', modo: 'Falla eléctrica', severidad: 'media' },
  { keywords: ['filtro', 'obstruc', 'colmat', 'presión'], componente: 'Sistema de filtración', modo: 'Obstrucción', severidad: 'baja' },
  { keywords: ['temperatura', 'calent', 'sobrecalent', 'enfriamiento', 'radiador'], componente: 'Sistema de enfriamiento', modo: 'Sobrecalentamiento', severidad: 'alta' },
  { keywords: ['vibra', 'ruido', 'golpe', 'desbalance', 'desalineación'], componente: 'Componente mecánico', modo: 'Vibración anormal', severidad: 'media' },
  { keywords: ['corrosión', 'oxid', 'herrumbre', 'deterioro'], componente: 'Estructura', modo: 'Corrosión', severidad: 'baja' },
  { keywords: ['irrigación', 'aspersor', 'boquilla', 'agua'], componente: 'Sistema de irrigación', modo: 'Falla de irrigación', severidad: 'baja' },
];

@Injectable()
export class NlpFallasService {
  constructor(
    @InjectRepository(RegistroFalla) private fallaRepo: Repository<RegistroFalla>,
  ) {}

  clasificarTexto(texto: string): ClasificacionResult {
    const lower = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const tokens = lower.split(/\s+/);

    let bestMatch = { score: 0, rule: KEYWORD_RULES[KEYWORD_RULES.length - 1] };

    for (const rule of KEYWORD_RULES) {
      const hits = rule.keywords.filter(kw => lower.includes(kw.normalize('NFD').replace(/[\u0300-\u036f]/g, '')));
      if (hits.length > bestMatch.score) {
        bestMatch = { score: hits.length, rule };
      }
    }

    const confianza = Math.min(0.95, bestMatch.score * 0.25 + 0.1);

    return {
      texto_original: texto,
      componente_sugerido: bestMatch.rule.componente,
      modo_falla_sugerido: bestMatch.rule.modo,
      severidad_sugerida: bestMatch.rule.severidad,
      confianza: Math.round(confianza * 100) / 100,
      palabras_clave: tokens.filter(t => t.length > 3).slice(0, 10),
    };
  }

  async clasificarHistorial(empresaId: string, limit: number = 50) {
    const fallas = await this.fallaRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC' },
      take: limit,
    });

    return fallas.map(f => ({
      id: f.id,
      activo_id: f.activo_id,
      fecha: f.fecha,
      descripcion_original: f.descripcion,
      clasificacion_actual: { componente: f.componente, modo_falla: f.modo_falla, severidad: f.severidad },
      clasificacion_sugerida: this.clasificarTexto(f.descripcion),
    }));
  }

  async getEstadisticasClasificacion(empresaId: string) {
    const fallas = await this.fallaRepo.find({ where: { empresa_id: empresaId } });

    const sinComponente = fallas.filter(f => !f.componente).length;
    const sinModo = fallas.filter(f => !f.modo_falla).length;
    const total = fallas.length;

    const clasificaciones = fallas.map(f => this.clasificarTexto(f.descripcion));
    const confianzaPromedio = clasificaciones.length
      ? Math.round(clasificaciones.reduce((s, c) => s + c.confianza, 0) / clasificaciones.length * 100) / 100
      : 0;

    const componentesDistribucion: Record<string, number> = {};
    clasificaciones.forEach(c => {
      componentesDistribucion[c.componente_sugerido] = (componentesDistribucion[c.componente_sugerido] || 0) + 1;
    });

    return {
      total_fallas: total,
      sin_componente: sinComponente,
      sin_modo_falla: sinModo,
      porcentaje_clasificado: total ? Math.round(((total - sinComponente) / total) * 100) : 0,
      confianza_promedio_nlp: confianzaPromedio,
      componentes_sugeridos: Object.entries(componentesDistribucion)
        .map(([componente, count]) => ({ componente, count }))
        .sort((a, b) => b.count - a.count),
    };
  }
}
