import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsArray, IsBoolean } from 'class-validator';

export class CreateDocumentoTecnicoDto {
  @ApiProperty({ example: 'Manual de operación equipo industrial' })
  @IsString()
  titulo: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiProperty({ example: 'manual', enum: ['manual', 'catalogo_partes', 'instructivo', 'video', 'ficha_tecnica', 'procedimiento'] })
  @IsString()
  tipo: string;

  @ApiPropertyOptional({ example: 'Volteadora V-50' })
  @IsString()
  @IsOptional()
  modelo_equipo?: string;

  @ApiPropertyOptional({ example: 'MarcaEquipo' })
  @IsString()
  @IsOptional()
  marca?: string;

  @ApiPropertyOptional({ example: 'mecanica', enum: ['mecanica', 'electrica', 'hidraulica', 'neumatica', 'general'] })
  @IsString()
  @IsOptional()
  categoria?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  url_archivo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  nombre_archivo?: string;

  @ApiPropertyOptional({ example: 'pdf' })
  @IsString()
  @IsOptional()
  formato?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  tamano_mb?: number;

  @ApiPropertyOptional({ example: ['mantenimiento', 'hidráulica', 'preventivo'] })
  @IsArray()
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  activo_id?: number;
}

export class UpdateDocumentoTecnicoDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  titulo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  tipo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  modelo_equipo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  marca?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  categoria?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  url_archivo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  nombre_archivo?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  formato?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  tamano_mb?: number;

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  activo_id?: number;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
