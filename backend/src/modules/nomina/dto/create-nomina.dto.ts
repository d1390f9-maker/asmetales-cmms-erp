import { IsString, IsNumber, IsOptional, IsBoolean, IsInt, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmpleadoDto {
  @ApiProperty() @IsString() cedula: string;
  @ApiProperty() @IsString() nombre: string;
  @ApiProperty() @IsString() cargo: string;
  @ApiPropertyOptional() @IsOptional() @IsString() departamento?: string;
  @ApiProperty() @IsString() fecha_ingreso: string;
  @ApiPropertyOptional() @IsOptional() @IsString() tipo_contrato?: string;
  @ApiProperty() @IsNumber() salario_base: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() auxilio_transporte?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsString() eps?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() fondo_pension?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() arl?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() caja_compensacion?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() cuenta_bancaria?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() banco?: string;
}

export class CreateNominaDto {
  @ApiProperty() @IsInt() @Min(2020) @Max(2030) anio: number;
  @ApiProperty() @IsInt() @Min(1) @Max(12) mes: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) @Max(2) quincena?: number;
  @ApiProperty() @IsString() fecha_pago: string;
}

export class UpdateDetalleNominaDto {
  @ApiPropertyOptional() @IsOptional() @IsInt() dias_trabajados?: number;
  @ApiPropertyOptional() @IsOptional() @IsInt() horas_extras?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() otros_devengados?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() otros_descuentos?: number;
}
