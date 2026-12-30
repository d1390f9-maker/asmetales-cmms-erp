import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import * as crypto from 'crypto';

function generateSecret(): string {
  const bytes = crypto.randomBytes(20);
  const base32chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let secret = '';
  for (let i = 0; i < bytes.length; i++) {
    secret += base32chars[bytes[i] % 32];
  }
  return secret;
}

function generateTOTP(secret: string, time?: number): string {
  const epoch = Math.floor((time || Date.now()) / 1000 / 30);
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(0, 0);
  buf.writeUInt32BE(epoch, 4);
  const base32chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const decoded = Buffer.alloc(Math.floor(secret.length * 5 / 8));
  let bits = 0, value = 0, idx = 0;
  for (const c of secret) {
    value = (value << 5) | base32chars.indexOf(c);
    bits += 5;
    if (bits >= 8) { decoded[idx++] = (value >>> (bits - 8)) & 255; bits -= 8; }
  }
  const hmac = crypto.createHmac('sha1', decoded).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code = ((hmac[offset] & 0x7f) << 24 | hmac[offset + 1] << 16 | hmac[offset + 2] << 8 | hmac[offset + 3]) % 1000000;
  return code.toString().padStart(6, '0');
}

@ApiTags('Two-Factor Auth')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('auth/2fa')
export class TwoFactorController {
  constructor(private readonly ds: DataSource) {}

  @Get('status')
  @ApiOperation({ summary: 'Estado de 2FA del usuario' })
  async status(@Req() req: any) {
    const userId = req.user.id || req.user.sub;
    const rows = await this.ds.query(`SELECT two_factor_enabled, two_factor_secret IS NOT NULL as has_secret FROM usuarios WHERE id = $1`, [userId]);
    return { enabled: rows[0]?.two_factor_enabled || false, configured: rows[0]?.has_secret || false };
  }

  @Post('setup')
  @ApiOperation({ summary: 'Generar secreto TOTP para configurar 2FA' })
  async setup(@Req() req: any) {
    const userId = req.user.id || req.user.sub;
    const secret = generateSecret();
    await this.ds.query(`UPDATE usuarios SET two_factor_secret = $1 WHERE id = $2`, [secret, userId]);
    const email = req.user.email || '';
    const otpauth = `otpauth://totp/Apeiron:${encodeURIComponent(email)}?secret=${secret}&issuer=Apeiron&algorithm=SHA1&digits=6&period=30`;
    return { secret, otpauth_url: otpauth };
  }

  @Post('verify')
  @ApiOperation({ summary: 'Verificar código TOTP y activar 2FA' })
  async verify(@Req() req: any, @Body() body: { code: string }) {
    const userId = req.user.id || req.user.sub;
    const rows = await this.ds.query(`SELECT two_factor_secret FROM usuarios WHERE id = $1`, [userId]);
    if (!rows[0]?.two_factor_secret) return { error: 'No hay secreto configurado. Ejecuta /setup primero.' };
    const secret = rows[0].two_factor_secret;
    const now = Date.now();
    const valid = [generateTOTP(secret, now - 30000), generateTOTP(secret, now), generateTOTP(secret, now + 30000)].includes(body.code);
    if (!valid) return { error: 'Código inválido. Intenta de nuevo.' };
    await this.ds.query(`UPDATE usuarios SET two_factor_enabled = true WHERE id = $1`, [userId]);
    return { enabled: true };
  }

  @Post('disable')
  @ApiOperation({ summary: 'Desactivar 2FA' })
  async disable(@Req() req: any, @Body() body: { code: string }) {
    const userId = req.user.id || req.user.sub;
    const rows = await this.ds.query(`SELECT two_factor_secret FROM usuarios WHERE id = $1`, [userId]);
    if (!rows[0]?.two_factor_secret) return { error: 'No hay 2FA configurado' };
    const secret = rows[0].two_factor_secret;
    const now = Date.now();
    const valid = [generateTOTP(secret, now - 30000), generateTOTP(secret, now), generateTOTP(secret, now + 30000)].includes(body.code);
    if (!valid) return { error: 'Código inválido' };
    await this.ds.query(`UPDATE usuarios SET two_factor_enabled = false, two_factor_secret = NULL WHERE id = $1`, [userId]);
    return { disabled: true };
  }
}
