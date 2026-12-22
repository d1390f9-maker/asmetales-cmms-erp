import { IsNotEmpty, IsOptional, IsNumber, IsString, IsArray, ValidateNested, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class DetallePOSDto {
  @IsOptional() @IsString() producto_id?: string;
  @IsNotEmpty() @IsString() descripcion: string;
  @IsNotEmpty() @IsNumber() @Min(0.01) cantidad: number;
  @IsNotEmpty() @IsNumber() @Min(0) precio_unitario: number;
  @IsOptional() @IsNumber() iva_pct?: number;
  @IsOptional() @IsNumber() descuento?: number;
}

export class CreateVentaPOSDto {
  @IsOptional() @IsString() cliente_id?: string;
  @IsOptional() @IsString() cliente_nombre?: string;
  @IsOptional() @IsString() cliente_documento?: string;
  @IsOptional() @IsString() forma_pago?: string;
  @IsOptional() @IsNumber() recibido?: number;
  @IsOptional() @IsString() observaciones?: string;
  @IsArray() @ValidateNested({ each: true }) @Type(() => DetallePOSDto) detalles: DetallePOSDto[];
}
