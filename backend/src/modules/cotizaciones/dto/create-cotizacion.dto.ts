import { IsString, IsOptional, IsUUID, IsNumber, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class DetalleLineaDto {
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() producto_id?: string;
  @ApiProperty() @IsString() descripcion: string;
  @ApiProperty({ default: 1 }) @IsNumber() cantidad: number;
  @ApiProperty() @IsNumber() precio_unitario: number;
  @ApiProperty({ default: 19 }) @IsNumber() @IsOptional() iva_pct?: number;
}

export class CreateCotizacionDto {
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() cliente_id?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() proveedor_id?: string;
  @ApiProperty({ required: false, default: 'venta' }) @IsString() @IsOptional() tipo_documento?: string;
  @ApiProperty() @IsDateString() fecha: string;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() vigencia?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() condiciones?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() observaciones?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() vendedor?: string;
  @ApiProperty({ type: [DetalleLineaDto], required: false })
  @IsArray() @IsOptional() @ValidateNested({ each: true }) @Type(() => DetalleLineaDto) detalle?: DetalleLineaDto[];
  @ApiProperty({ required: false, default: 'COP' }) @IsString() @IsOptional() moneda_codigo?: string;
  @ApiProperty({ required: false, default: 1 }) @IsNumber() @IsOptional() tasa_cambio?: number;
  empresa_id?: string;
}
export class UpdateCotizacionDto {
  @IsString() @IsOptional() estado?: string;
  @IsString() @IsOptional() condiciones?: string;
  @IsString() @IsOptional() observaciones?: string;
}
