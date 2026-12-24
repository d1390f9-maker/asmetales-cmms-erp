import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import * as ExcelJS from 'exceljs';
import { Response } from 'express';

interface ModuleConfig {
  entity: string;
  table: string;
  columns: { field: string; header: string; type?: string }[];
}

const MODULE_CONFIGS: Record<string, ModuleConfig> = {
  activos: {
    entity: 'activos_cmms',
    table: 'activos_cmms',
    columns: [
      { field: 'codigo', header: 'Código' },
      { field: 'nombre', header: 'Nombre' },
      { field: 'marca', header: 'Marca' },
      { field: 'modelo', header: 'Modelo' },
      { field: 'serie', header: 'Serie' },
      { field: 'tipo', header: 'Tipo' },
      { field: 'ubicacion', header: 'Ubicación' },
      { field: 'estado', header: 'Estado' },
      { field: 'fecha_adquisicion', header: 'Fecha Adquisición', type: 'date' },
    ],
  },
  clientes: {
    entity: 'clientes',
    table: 'clientes',
    columns: [
      { field: 'nit', header: 'NIT' },
      { field: 'nombre', header: 'Nombre' },
      { field: 'contacto', header: 'Contacto' },
      { field: 'email', header: 'Email' },
      { field: 'telefono', header: 'Teléfono' },
      { field: 'direccion', header: 'Dirección' },
      { field: 'ciudad', header: 'Ciudad' },
      { field: 'pais', header: 'País' },
    ],
  },
  productos: {
    entity: 'productos',
    table: 'productos',
    columns: [
      { field: 'codigo', header: 'Código' },
      { field: 'nombre', header: 'Nombre' },
      { field: 'descripcion', header: 'Descripción' },
      { field: 'categoria', header: 'Categoría' },
      { field: 'unidad_medida', header: 'Unidad' },
      { field: 'stock_actual', header: 'Stock Actual', type: 'number' },
      { field: 'stock_minimo', header: 'Stock Mínimo', type: 'number' },
      { field: 'costo_unitario', header: 'Costo Unitario', type: 'number' },
      { field: 'ubicacion', header: 'Ubicación' },
      { field: 'bodega', header: 'Bodega' },
    ],
  },
  proveedores: {
    entity: 'proveedores',
    table: 'proveedores',
    columns: [
      { field: 'nit', header: 'NIT' },
      { field: 'nombre', header: 'Nombre' },
      { field: 'contacto', header: 'Contacto' },
      { field: 'email', header: 'Email' },
      { field: 'telefono', header: 'Teléfono' },
      { field: 'direccion', header: 'Dirección' },
      { field: 'ciudad', header: 'Ciudad' },
    ],
  },
  ordenes_trabajo: {
    entity: 'ordenes_trabajo',
    table: 'ordenes_trabajo',
    columns: [
      { field: 'numero', header: 'Número OT' },
      { field: 'tipo', header: 'Tipo' },
      { field: 'prioridad', header: 'Prioridad' },
      { field: 'estado', header: 'Estado' },
      { field: 'descripcion', header: 'Descripción' },
      { field: 'fecha_inicio', header: 'Fecha Inicio', type: 'date' },
      { field: 'fecha_fin', header: 'Fecha Fin', type: 'date' },
      { field: 'tecnico_asignado', header: 'Técnico' },
    ],
  },
  planes_mantenimiento: {
    entity: 'planes_mantenimiento',
    table: 'planes_mantenimiento',
    columns: [
      { field: 'nombre', header: 'Nombre' },
      { field: 'tipo', header: 'Tipo' },
      { field: 'frecuencia', header: 'Frecuencia' },
      { field: 'frecuencia_valor', header: 'Valor Frecuencia', type: 'number' },
      { field: 'estado', header: 'Estado' },
      { field: 'descripcion', header: 'Descripción' },
      { field: 'ultima_ejecucion', header: 'Última Ejecución', type: 'date' },
      { field: 'proxima_ejecucion', header: 'Próxima Ejecución', type: 'date' },
    ],
  },
};

@Injectable()
export class ImportExportService {
  constructor(private dataSource: DataSource) {}

  getModulosDisponibles() {
    return Object.entries(MODULE_CONFIGS).map(([key, config]) => ({
      modulo: key,
      tabla: config.table,
      columnas: config.columns.map(c => ({ campo: c.field, titulo: c.header, tipo: c.type || 'text' })),
    }));
  }

  async exportarExcel(modulo: string, empresaId: number, res: Response) {
    const config = MODULE_CONFIGS[modulo];
    if (!config) throw new BadRequestException(`Módulo '${modulo}' no soportado para exportación`);

    const data = await this.dataSource.query(
      `SELECT ${config.columns.map(c => c.field).join(', ')} FROM ${config.table} WHERE empresa_id = $1 ORDER BY id`,
      [empresaId],
    );

    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'ASM·360° Suite';
    workbook.created = new Date();

    const sheet = workbook.addWorksheet(modulo.charAt(0).toUpperCase() + modulo.slice(1));

    sheet.columns = config.columns.map(col => ({
      header: col.header,
      key: col.field,
      width: col.type === 'date' ? 15 : 20,
    }));

    const headerRow = sheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: 'FFFFFF' } };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '2563EB' } };
    headerRow.alignment = { horizontal: 'center' };

    for (const row of data) {
      const values: any = {};
      for (const col of config.columns) {
        let val = row[col.field];
        if (col.type === 'date' && val) val = new Date(val);
        if (col.type === 'number' && val) val = parseFloat(val);
        values[col.field] = val;
      }
      sheet.addRow(values);
    }

    sheet.autoFilter = { from: 'A1', to: `${String.fromCharCode(64 + config.columns.length)}1` };

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=ASM360_${modulo}_${new Date().toISOString().slice(0,10)}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  }

  async exportarCSV(modulo: string, empresaId: number, res: Response) {
    const config = MODULE_CONFIGS[modulo];
    if (!config) throw new BadRequestException(`Módulo '${modulo}' no soportado`);

    const data = await this.dataSource.query(
      `SELECT ${config.columns.map(c => c.field).join(', ')} FROM ${config.table} WHERE empresa_id = $1 ORDER BY id`,
      [empresaId],
    );

    const headers = config.columns.map(c => c.header).join(',');
    const rows = data.map((row: any) =>
      config.columns.map(col => {
        let val = row[col.field] ?? '';
        if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
          val = `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      }).join(','),
    );

    const csv = [headers, ...rows].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=ASM360_${modulo}_${new Date().toISOString().slice(0,10)}.csv`);
    res.send('\ufeff' + csv);
  }

  async importarExcel(modulo: string, empresaId: number, buffer: any) {
    const config = MODULE_CONFIGS[modulo];
    if (!config) throw new BadRequestException(`Módulo '${modulo}' no soportado`);

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(buffer);
    const sheet = workbook.worksheets[0];
    if (!sheet) throw new BadRequestException('El archivo no tiene hojas de cálculo');

    const headerRow = sheet.getRow(1);
    const headerMap: Record<number, string> = {};
    headerRow.eachCell((cell, colNumber) => {
      const header = cell.value?.toString()?.trim();
      const col = config.columns.find(c => c.header === header);
      if (col) headerMap[colNumber] = col.field;
    });

    if (Object.keys(headerMap).length === 0) {
      throw new BadRequestException('No se encontraron columnas válidas. Headers esperados: ' + config.columns.map(c => c.header).join(', '));
    }

    const records: any[] = [];
    let errors: string[] = [];

    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const record: any = { empresa_id: empresaId };
      for (const [colStr, field] of Object.entries(headerMap)) {
        const colNum = parseInt(colStr);
        let value = row.getCell(colNum).value;
        if (value && typeof value === 'object' && 'result' in value) value = (value as any).result;
        if (value !== null && value !== undefined && value !== '') {
          record[field] = value;
        }
      }
      if (Object.keys(record).length > 1) {
        records.push(record);
      }
    });

    if (records.length === 0) {
      throw new BadRequestException('No se encontraron registros para importar');
    }

    let insertados = 0;
    let actualizados = 0;
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (const record of records) {
        const identField = config.columns[0].field;
        if (record[identField]) {
          const existing = await queryRunner.query(
            `SELECT id FROM ${config.table} WHERE empresa_id = $1 AND ${identField} = $2 LIMIT 1`,
            [empresaId, record[identField]],
          );

          if (existing.length > 0) {
            const setClauses = Object.entries(record)
              .filter(([k]) => k !== 'empresa_id' && k !== identField)
              .map(([k], i) => `${k} = $${i + 2}`)
              .join(', ');
            const values = Object.entries(record)
              .filter(([k]) => k !== 'empresa_id' && k !== identField)
              .map(([, v]) => v);

            if (setClauses) {
              await queryRunner.query(
                `UPDATE ${config.table} SET ${setClauses} WHERE id = $1`,
                [existing[0].id, ...values],
              );
              actualizados++;
            }
          } else {
            const fields = Object.keys(record).join(', ');
            const placeholders = Object.keys(record).map((_, i) => `$${i + 1}`).join(', ');
            await queryRunner.query(
              `INSERT INTO ${config.table} (${fields}) VALUES (${placeholders})`,
              Object.values(record),
            );
            insertados++;
          }
        }
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException(`Error en importación fila: ${err.message}`);
    } finally {
      await queryRunner.release();
    }

    return {
      total_procesados: records.length,
      insertados,
      actualizados,
      errores: errors.length,
      detalle_errores: errors.slice(0, 10),
    };
  }

  async getPlantilla(modulo: string, res: Response) {
    const config = MODULE_CONFIGS[modulo];
    if (!config) throw new BadRequestException(`Módulo '${modulo}' no soportado`);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Plantilla');

    sheet.columns = config.columns.map(col => ({
      header: col.header,
      key: col.field,
      width: 20,
    }));

    const headerRow = sheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: 'FFFFFF' } };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '2563EB' } };

    const instrucciones = workbook.addWorksheet('Instrucciones');
    instrucciones.getCell('A1').value = 'Instrucciones de importación';
    instrucciones.getCell('A1').font = { bold: true, size: 14 };
    instrucciones.getCell('A3').value = '1. Complete los datos en la hoja "Plantilla"';
    instrucciones.getCell('A4').value = '2. No modifique los encabezados de las columnas';
    instrucciones.getCell('A5').value = '3. Los campos numéricos deben ser números (sin formato de texto)';
    instrucciones.getCell('A6').value = '4. Las fechas deben estar en formato YYYY-MM-DD';
    instrucciones.getCell('A7').value = `5. Columnas disponibles: ${config.columns.map(c => c.header).join(', ')}`;
    instrucciones.getColumn(1).width = 60;

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=Plantilla_${modulo}.xlsx`);
    await workbook.xlsx.write(res);
    res.end();
  }
}
