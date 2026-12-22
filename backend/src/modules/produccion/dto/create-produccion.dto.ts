import { IsNotEmpty, IsOptional, IsNumber, IsString, IsArray, ValidateNested, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class BOMDetalleDto {
  @IsNotEmpty() @IsString() producto_id: string;
  @IsOptional() @IsString() producto_nombre?: string;
  @IsNotEmpty() @IsNumber() @Min(0.0001) cantidad: number;
  @IsOptional() @IsString() unidad?: string;
  @IsOptional() @IsNumber() costo_unitario?: number;
  @IsOptional() @IsString() observaciones?: string;
}

export class CreateBOMDto {
  @IsNotEmpty() @IsString() codigo: string;
  @IsNotEmpty() @IsString() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsString() producto_terminado_id?: string;
  @IsOptional() @IsNumber() cantidad_producida?: number;
  @IsOptional() @IsString() unidad?: string;
  @IsOptional() @IsString() version?: string;
  @IsArray() @ValidateNested({ each: true }) @Type(() => BOMDetalleDto) detalles: BOMDetalleDto[];
}

export class CreateOrdenProduccionDto {
  @IsNotEmpty() @IsString() bom_id: string;
  @IsNotEmpty() @IsNumber() @Min(0.01) cantidad: number;
  @IsNotEmpty() @IsString() fecha: string;
  @IsOptional() @IsString() fecha_entrega?: string;
  @IsOptional() @IsString() observaciones?: string;
  @IsOptional() @IsString() responsable?: string;
}
