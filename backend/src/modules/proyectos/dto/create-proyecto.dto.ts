import { IsNotEmpty, IsOptional, IsNumber, IsString, Min, Max } from 'class-validator';

export class CreateProyectoDto {
  @IsNotEmpty() @IsString() codigo: string;
  @IsNotEmpty() @IsString() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsString() cliente_id?: string;
  @IsOptional() @IsString() cliente_nombre?: string;
  @IsNotEmpty() @IsString() fecha_inicio: string;
  @IsOptional() @IsString() fecha_fin_estimada?: string;
  @IsOptional() @IsNumber() @Min(0) presupuesto?: number;
  @IsOptional() @IsString() responsable?: string;
  @IsOptional() @IsString() observaciones?: string;
}

export class CreateTareaDto {
  @IsNotEmpty() @IsString() nombre: string;
  @IsOptional() @IsString() descripcion?: string;
  @IsOptional() @IsString() responsable?: string;
  @IsOptional() @IsString() fecha_inicio?: string;
  @IsOptional() @IsString() fecha_fin?: string;
  @IsOptional() @IsNumber() orden?: number;
}

export class UpdateAvanceDto {
  @IsNotEmpty() @IsNumber() @Min(0) @Max(100) avance: number;
}
