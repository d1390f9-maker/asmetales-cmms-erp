import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
import { IsEmail, IsString, MinLength } from 'class-validator';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { EmailService } from '../email/email.service';

class RequestResetDto {
  @IsEmail()
  email: string;
}

class ResetPasswordDto {
  @IsString()
  token: string;

  @IsString()
  @MinLength(8)
  nueva_password: string;
}

@ApiTags('Auth')
@Public()
@Controller('auth')
export class PasswordResetController {
  constructor(
    private readonly ds: DataSource,
    private readonly emailService: EmailService,
  ) {}

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 60000, limit: 3 } })
  @ApiOperation({ summary: 'Solicitar reset de contraseña' })
  async requestReset(@Body() dto: RequestResetDto) {
    const [user] = await this.ds.query(
      `SELECT id, email, empresa_id FROM usuarios WHERE email = $1 AND activo = true`,
      [dto.email],
    );

    if (user) {
      const token = crypto.randomBytes(32).toString('hex');
      const expires = new Date(Date.now() + 3600000);

      await this.ds.query(
        `UPDATE usuarios SET reset_token = $1, reset_token_expires = $2 WHERE id = $3`,
        [token, expires, user.id],
      );

      const baseUrl = process.env.FRONTEND_URL || process.env.APP_URL || 'https://asm360.com.co';
      await this.emailService.sendEmail({
        to: user.email,
        tipo: 'reset_password',
        empresa_id: user.empresa_id,
        variables: {
          email: user.email,
          reset_url: `${baseUrl}/reset-password?token=${token}`,
        },
      });
    }

    return { message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.' };
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @ApiOperation({ summary: 'Restablecer contraseña con token' })
  async resetPassword(@Body() dto: ResetPasswordDto) {
    const [user] = await this.ds.query(
      `SELECT id FROM usuarios WHERE reset_token = $1 AND reset_token_expires > NOW() AND activo = true`,
      [dto.token],
    );

    if (!user) {
      return { error: 'Token inválido o expirado' };
    }

    const hashed = await bcrypt.hash(dto.nueva_password, 10);
    await this.ds.query(
      `UPDATE usuarios SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL WHERE id = $2`,
      [hashed, user.id],
    );

    return { message: 'Contraseña actualizada exitosamente' };
  }

  @Post('validate-reset-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Validar si un token de reset es válido' })
  async validateToken(@Body() body: { token: string }) {
    const [user] = await this.ds.query(
      `SELECT id FROM usuarios WHERE reset_token = $1 AND reset_token_expires > NOW() AND activo = true`,
      [body.token],
    );
    return { valid: !!user };
  }
}
