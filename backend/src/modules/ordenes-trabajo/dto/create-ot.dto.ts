import { IsString, IsOptional, IsUUID, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOtDto {
  @ApiProperty() @IsUUID() activo_id: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() cliente_id?: string;
  @ApiProperty({ default: 'correctivo' }) @IsString() @IsOptional() tipo?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() subtipo?: string;
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() codigo_servicio_id?: string;
  @ApiProperty({ default: 'media' }) @IsString() @IsOptional() prioridad?: string;
  @ApiProperty() @IsString() descripcion: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() solicitante?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() tecnico_responsable?: string;
  @ApiProperty({ required: false }) @IsDateString() @IsOptional() fecha_programada?: string;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() horometro_apertura?: number;
  empresa_id?: string;
}
export class UpdateOtDto {
  @IsString() @IsOptional() estado?: string;
  @IsString() @IsOptional() diagnostico?: string;
  @IsString() @IsOptional() trabajos_realizados?: string;
  @IsString() @IsOptional() tecnico_responsable?: string;
  @IsDateString() @IsOptional() fecha_inicio?: string;
  @IsDateString() @IsOptional() fecha_fin?: string;
  @IsNumber() @IsOptional() horas_trabajo?: number;
  @IsNumber() @IsOptional() costo_mano_obra?: number;
  @IsNumber() @IsOptional() costo_repuestos?: number;
  @IsNumber() @IsOptional() costo_externo?: number;
  @IsString() @IsOptional() observaciones?: string;
}
export class CreateOtRepuestoDto {
  @ApiProperty({ required: false }) @IsUUID() @IsOptional() producto_id?: string;
  @ApiProperty() @IsString() descripcion: string;
  @ApiProperty({ default: 1 }) @IsNumber() @IsOptional() cantidad?: number;
  @ApiProperty({ default: 0 }) @IsNumber() @IsOptional() costo_unitario?: number;
  empresa_id?: string;
}
