import { IsUUID, IsNotEmpty, IsNumber, Min, IsDateString, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLecturaHorometroDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  activo_id: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  cliente_id?: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  horas_actuales: number;

  @ApiProperty()
  @IsDateString()
  fecha_lectura: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  observaciones?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  registrado_por?: string;
}
