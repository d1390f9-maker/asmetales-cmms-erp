import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

export interface JwtPayload {
  sub: string;
  email: string;
  empresa_id: string;
  rol: string | null;
  es_super_admin: boolean;
  cliente_id?: string | null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'asmetales-dev-secret-2026',
    });
  }

  validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      email: payload.email,
      empresa_id: payload.empresa_id,
      rol: payload.rol,
      es_super_admin: payload.es_super_admin ?? false,
      cliente_id: payload.cliente_id || null,
    };
  }
}
