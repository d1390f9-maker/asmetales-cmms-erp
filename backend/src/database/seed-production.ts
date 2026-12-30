import { DataSource } from 'typeorm';
import { databaseConfig } from '../config/database.config';
import { seedPlanes } from '../modules/licencias/seed-planes';
import { seedConfiguracion } from '../modules/configuracion/seed-configuracion';
import { seedGeografia } from '../modules/geografia/seed-geografia';

async function seedProduction() {
  const ds = new DataSource({
    ...(databaseConfig() as any),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  });
  await ds.initialize();
  console.log('Connected to database (production seed)');

  await seedPlanes(ds);
  console.log('[prod] Plans, modules, sizes and plan_modulos seeded');

  await seedConfiguracion(ds);
  console.log('[prod] Configuration keys and sector templates seeded');

  await seedGeografia(ds);
  console.log('[prod] Geography, currencies, subdivisions and country packages seeded');

  await ds.destroy();
  console.log('Production seed completed successfully');
}

seedProduction().catch((err) => {
  console.error('Production seed failed:', err);
  process.exit(1);
});
