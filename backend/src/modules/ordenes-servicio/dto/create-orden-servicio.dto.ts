import { IsNotEmpty, IsOptional, IsNumber, IsString, IsBoolean, Min } from 'class-validator';

export class CreateOrdenServicioDto {
  @IsOptional() @IsString() cliente_id?: string;
  @IsOptional() @IsString() cliente_nombre?: string;
  @IsOptional() @IsString() activo_id?: string;
  @IsOptional() @IsString() activo_nombre?: string;
  @IsOptional() @IsString() tipo_servicio?: string;
  @IsOptional() @IsString() codigo_servicio?: string;
  @IsNotEmpty() @IsString() descripcion: string;
  @IsNotEmpty() @IsString() fecha_inicio: string;
  @IsOptional() @IsString() fecha_fin?: string;
  @IsOptional() @IsString() ubicacion?: string;
  @IsOptional() @IsString() prioridad?: string;
  @IsOptional() @IsString() responsable?: string;
  @IsOptional() @IsNumber() horas_estimadas?: number;
  @IsOptional() @IsBoolean() requiere_hospedaje?: boolean;
  @IsOptional() @IsNumber() dias_hospedaje?: number;
  @IsOptional() @IsNumber() costo_hospedaje?: number;
  @IsOptional() @IsNumber() costo_transporte?: number;
  @IsOptional() @IsString() hotel_nombre?: string;
  @IsOptional() @IsString() hotel_direccion?: string;
  @IsOptional() @IsNumber() num_tecnicos?: number;
  @IsOptional() @IsBoolean() servicio_todo_costo?: boolean;
  @IsOptional() @IsString() codigo_servicio_id?: string;
  @IsOptional() @IsString() observaciones?: string;
}

export class RegistrarHorasDto {
  @IsNotEmpty() @IsString() tecnico_nombre: string;
  @IsOptional() @IsString() tecnico_id?: string;
  @IsNotEmpty() @IsString() fecha: string;
  @IsNotEmpty() @IsNumber() @Min(0.5) horas: number;
  @IsOptional() @IsString() tipo_hora?: string;
  @IsOptional() @IsNumber() valor_hora?: number;
  @IsOptional() @IsString() actividad?: string;
}

export class RegistrarRepuestoDto {
  @IsOptional() @IsString() producto_id?: string;
  @IsNotEmpty() @IsString() descripcion: string;
  @IsNotEmpty() @IsNumber() @Min(0.01) cantidad: number;
  @IsNotEmpty() @IsNumber() @Min(0) costo_unitario: number;
}
