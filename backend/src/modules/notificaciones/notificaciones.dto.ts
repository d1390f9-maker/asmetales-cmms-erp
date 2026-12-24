import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsArray, IsBoolean } from 'class-validator';

export class CreateNotificacionDto {
  @ApiProperty({ example: 'pm_vencido' })
  @IsString()
  tipo: string;

  @ApiProperty({ example: 'alta' })
  @IsString()
  prioridad: string;

  @ApiProperty({ example: 'PM próximo: Cambio aceite' })
  @IsString()
  titulo: string;

  @ApiProperty()
  @IsString()
  mensaje: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  enlace?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  canal?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  usuario_id?: number;
}

export class UpsertAlertaConfigDto {
  @ApiProperty({ example: 'pm_vencido', enum: ['pm_vencido', 'ot_pendiente', 'factura_vencer', 'inventario_bajo'] })
  @IsString()
  tipo_alerta: string;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  activa?: boolean;

  @ApiPropertyOptional({ example: 7 })
  @IsNumber()
  @IsOptional()
  dias_anticipacion?: number;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  notificar_sistema?: boolean;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  notificar_email?: boolean;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  notificar_whatsapp?: boolean;

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  emails_destino?: string[];

  @ApiPropertyOptional()
  @IsArray()
  @IsOptional()
  telefonos_destino?: string[];

  @ApiPropertyOptional({ example: '08:00' })
  @IsString()
  @IsOptional()
  hora_envio?: string;
}
