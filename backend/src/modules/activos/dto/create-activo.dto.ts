import { IsString, IsOptional, IsNumber, IsUUID, IsDateString, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateActivoDto {
  @ApiProperty() @IsString() codigo: string;
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() marca?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() modelo?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() serie?: string;
  @ApiProperty({ required: false, default: 'equipo_industrial' }) @IsString() @IsOptional() tipo?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() categoria?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() ubicacion?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() cliente_id?: string;
  @ApiProperty({ required: false, default: 'operativo' }) @IsString() @IsOptional() estado?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() horometro?: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() odometro?: number;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() fecha_instalacion?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() valor_adquisicion?: number;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() vida_util_horas?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  @ApiProperty({ required: false }) @IsObject() @IsOptional() especificaciones?: Record<string, any>;
  @ApiProperty({ required: false }) @IsString() @IsOptional() imagen_url?: string;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() fecha_garantia?: string;
  empresa_id?: string;
}
export class UpdateActivoDto {
  @IsString() @IsOptional() nombre?: string;
  @IsString() @IsOptional() marca?: string;
  @IsString() @IsOptional() modelo?: string;
  @IsString() @IsOptional() serie?: string;
  @IsString() @IsOptional() tipo?: string;
  @IsString() @IsOptional() categoria?: string;
  @IsString() @IsOptional() ubicacion?: string;
  @IsString() @IsOptional() estado?: string;
  @IsNumber() @IsOptional() horometro?: number;
  @IsNumber() @IsOptional() odometro?: number;
  @IsString() @IsOptional() observaciones?: string;
  @IsObject() @IsOptional() especificaciones?: Record<string, any>;
  @IsString() @IsOptional() imagen_url?: string;
  @IsNumber() @IsOptional() vida_util_horas?: number;
  @IsDateString() @IsOptional() fecha_garantia?: string;
}
