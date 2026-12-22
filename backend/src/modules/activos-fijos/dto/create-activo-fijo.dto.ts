import { IsNotEmpty, IsOptional, IsNumber, IsString, Min } from 'class-validator';

export class CreateActivoFijoDto {
  @IsNotEmpty() @IsString() codigo: string;
  @IsNotEmpty() @IsString() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsString() categoria?: string;
  @IsOptional() @IsString() marca?: string;
  @IsOptional() @IsString() modelo?: string;
  @IsOptional() @IsString() serie?: string;
  @IsOptional() @IsString() ubicacion?: string;
  @IsOptional() @IsString() responsable?: string;
  @IsNotEmpty() @IsString() fecha_adquisicion: string;
  @IsOptional() @IsString() fecha_inicio_depreciacion?: string;
  @IsNotEmpty() @IsNumber() @Min(0) valor_adquisicion: number;
  @IsOptional() @IsNumber() @Min(0) valor_residual?: number;
  @IsOptional() @IsNumber() @Min(1) vida_util_meses?: number;
  @IsOptional() @IsString() metodo_depreciacion?: string;
  @IsOptional() @IsString() cuenta_activo?: string;
  @IsOptional() @IsString() cuenta_depreciacion?: string;
  @IsOptional() @IsString() cuenta_gasto?: string;
}

export class DepreciarDto {
  @IsNotEmpty() @IsNumber() anio: number;
  @IsNotEmpty() @IsNumber() mes: number;
}

export class BajaActivoDto {
  @IsNotEmpty() @IsString() motivo_baja: string;
  @IsOptional() @IsString() fecha_baja?: string;
}
