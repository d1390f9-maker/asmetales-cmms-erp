import { IsString, IsOptional, IsEmail, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmpresaDto {
  @ApiProperty({ example: '900123456-1' })
  @IsString()
  nit: string;

  @ApiProperty({ example: 'Asmetales Ingeniería S.A.S.' })
  @IsString()
  razon_social: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  nombre_comercial?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  direccion?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  ciudad?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  departamento?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  telefono?: string;

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string;
}

export class UpdateEmpresaDto {
  @IsString() @IsOptional() razon_social?: string;
  @IsString() @IsOptional() nombre_comercial?: string;
  @IsString() @IsOptional() direccion?: string;
  @IsString() @IsOptional() ciudad?: string;
  @IsString() @IsOptional() departamento?: string;
  @IsString() @IsOptional() telefono?: string;
  @IsEmail() @IsOptional() email?: string;
  @IsBoolean() @IsOptional() activa?: boolean;
}

export class UpdateConfigDianDto {
  @ApiProperty({ example: 'Responsable de IVA', required: false })
  @IsString() @IsOptional() regimen_tributario?: string;

  @ApiProperty({ example: 'O-13,O-15,O-23,O-47', required: false })
  @IsString() @IsOptional() responsabilidades_dian?: string;

  @ApiProperty({ example: '2511,3311', required: false })
  @IsString() @IsOptional() actividades_economicas?: string;

  @ApiProperty({ example: '11001', required: false })
  @IsString() @IsOptional() codigo_municipio_dian?: string;

  @ApiProperty({ example: 'Persona Jurídica', required: false })
  @IsString() @IsOptional() tipo_contribuyente?: string;

  @ApiProperty({ example: '7', required: false })
  @IsString() @IsOptional() digito_verificacion?: string;

  @ApiProperty({ example: 'Juan Pérez', required: false })
  @IsString() @IsOptional() representante_legal?: string;

  @ApiProperty({ example: '1234567890', required: false })
  @IsString() @IsOptional() representante_legal_cc?: string;

  @ApiProperty({ example: 'ASM360-ERP-v1', required: false })
  @IsString() @IsOptional() software_id_dian?: string;

  @ApiProperty({ example: '12345', required: false })
  @IsString() @IsOptional() software_pin_dian?: string;

  @ApiProperty({ example: 'pruebas', required: false })
  @IsString() @IsOptional() ambiente_dian?: string;

  @ApiProperty({ example: 'certificado.p12', required: false })
  @IsString() @IsOptional() certificado_digital_nombre?: string;

  @ApiProperty({ example: 'FV', required: false })
  @IsString() @IsOptional() prefijo_facturacion?: string;

  @ApiProperty({ example: '18764000001', required: false })
  @IsString() @IsOptional() numero_resolucion_vigente?: string;
}
