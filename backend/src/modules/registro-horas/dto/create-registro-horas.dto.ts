import { IsString, IsOptional, IsNumber, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRegistroHorasDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() empleado_ref?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() centro_costo_ref?: string;
  @ApiProperty() @IsDateString() fecha_hora_inicio: string;
  @ApiProperty() @IsDateString() fecha_hora_final: string;
  @ApiProperty({ required: false }) @IsBoolean() @IsOptional() hospedaje?: boolean;
  @ApiProperty({ default: 0 }) @IsNumber() @IsOptional() horas_trabajadas?: number;
  empresa_id?: string;
}
