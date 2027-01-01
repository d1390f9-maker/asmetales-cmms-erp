import { IsString, IsUUID, IsOptional, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMedicionDto {
  @ApiProperty() @IsUUID() activo_id: string;
  @ApiProperty() @IsString() tipo: string;
  @ApiPropertyOptional() @IsOptional() @IsString() parametro?: string;
  @ApiProperty() @IsNumber() valor: number;
  @ApiPropertyOptional() @IsOptional() @IsString() unidad?: string;
  @ApiPropertyOptional() @IsOptional() @IsNumber() limite_inferior?: number;
  @ApiPropertyOptional() @IsOptional() @IsNumber() limite_superior?: number;
  @ApiPropertyOptional() @IsOptional() @IsDateString() fecha?: Date;
  @ApiPropertyOptional() @IsOptional() @IsString() fuente?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() observaciones?: string;
}
