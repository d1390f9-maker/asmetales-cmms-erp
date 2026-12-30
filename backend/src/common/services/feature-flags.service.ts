import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { FeatureFlag } from '../entities/feature-flag.entity';

@Injectable()
export class FeatureFlagsService {
  constructor(
    @InjectRepository(FeatureFlag)
    private readonly flagRepo: Repository<FeatureFlag>,
  ) {}

  async isEnabled(clave: string, empresaId?: string): Promise<boolean> {
    const now = new Date();

    const empresaFlag = empresaId
      ? await this.flagRepo.findOne({
          where: { clave, empresa_id: empresaId },
        })
      : null;

    if (empresaFlag) {
      if (!empresaFlag.activo) return false;
      if (empresaFlag.desde && empresaFlag.desde > now) return false;
      if (empresaFlag.hasta && empresaFlag.hasta < now) return false;
      return true;
    }

    const globalFlag = await this.flagRepo.findOne({
      where: { clave, empresa_id: IsNull() },
    });

    if (!globalFlag) return false;
    if (!globalFlag.activo) return false;
    if (globalFlag.desde && globalFlag.desde > now) return false;
    if (globalFlag.hasta && globalFlag.hasta < now) return false;
    return true;
  }

  async getAll(empresaId?: string): Promise<Record<string, boolean>> {
    const flags = await this.flagRepo.find({
      where: [
        { empresa_id: empresaId },
        { empresa_id: IsNull() },
      ],
    });

    const result: Record<string, boolean> = {};
    const now = new Date();

    for (const flag of flags) {
      const active =
        flag.activo &&
        (!flag.desde || flag.desde <= now) &&
        (!flag.hasta || flag.hasta >= now);

      if (flag.empresa_id === empresaId) {
        result[flag.clave] = active;
      } else if (!(flag.clave in result)) {
        result[flag.clave] = active;
      }
    }

    return result;
  }

  async setFlag(
    clave: string,
    activo: boolean,
    empresaId?: string,
  ): Promise<FeatureFlag> {
    let flag = await this.flagRepo.findOne({
      where: { clave, empresa_id: empresaId || IsNull() },
    });

    if (flag) {
      flag.activo = activo;
      return this.flagRepo.save(flag);
    }

    return this.flagRepo.save(
      this.flagRepo.create({ clave, activo, empresa_id: empresaId }),
    );
  }
}
