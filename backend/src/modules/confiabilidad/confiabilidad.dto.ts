import { IsString, IsUUID, IsOptional, IsInt, Min, Max, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAmefDto {
  @ApiProperty() @IsUUID() activo_id: string;
  @ApiProperty() @IsString() nombre: string;
  @ApiPropertyOptional() @IsOptional() @IsString() descripcion?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() responsable?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_revision?: Date;
}

export class UpdateAmefDto {
  @ApiPropertyOptional() @IsOptional() @IsString() nombre?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() descripcion?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() estado?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() responsable?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_revision?: Date;
}

export class CreateModoFallaDto {
  @ApiProperty() @IsUUID() analisis_id: string;
  @ApiProperty() @IsString() componente: string;
  @ApiProperty() @IsString() funcion: string;
  @ApiProperty() @IsString() modo_falla: string;
  @ApiProperty() @IsString() efecto: string;
  @ApiPropertyOptional() @IsOptional() @IsString() causa?: string;
  @ApiProperty() @IsInt() @Min(1) @Max(10) severidad: number;
  @ApiProperty() @IsInt() @Min(1) @Max(10) ocurrencia: number;
  @ApiProperty() @IsInt() @Min(1) @Max(10) deteccion: number;
  @ApiPropertyOptional() @IsOptional() @IsString() accion_recomendada?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() responsable_accion?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_limite?: Date;
}

export class UpdateModoFallaDto {
  @ApiPropertyOptional() @IsOptional() @IsString() componente?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() funcion?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() modo_falla?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() efecto?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() causa?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) severidad?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) ocurrencia?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) deteccion?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() accion_recomendada?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() responsable_accion?: string;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha_limite?: Date;
  @ApiPropertyOptional() @IsOptional() @IsString() estado_accion?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) severidad_post?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) ocurrencia_post?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(10) deteccion_post?: number;
}
