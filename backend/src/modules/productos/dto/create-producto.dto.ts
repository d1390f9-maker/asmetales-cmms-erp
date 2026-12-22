import { IsString, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductoDto {
  @ApiProperty() @IsString() codigo: string;
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() descripcion?: string;
  @ApiProperty({ required: false, default: 'repuesto' }) @IsString() @IsOptional() tipo?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() categoria?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() unidad_medida?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() precio_unitario?: number;
  @ApiProperty({ required: false, default: 19 }) @IsNumber() @IsOptional() iva_pct?: number;
  empresa_id?: string;
}
export class UpdateProductoDto {
  @IsString() @IsOptional() nombre?: string;
  @IsString() @IsOptional() descripcion?: string;
  @IsString() @IsOptional() tipo?: string;
  @IsString() @IsOptional() categoria?: string;
  @IsString() @IsOptional() unidad_medida?: string;
  @IsNumber() @IsOptional() precio_unitario?: number;
  @IsNumber() @IsOptional() iva_pct?: number;
}
