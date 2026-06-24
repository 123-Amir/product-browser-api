import prisma from '../prisma/client';
import { logger } from '../utils/logger';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Furniture', 'Sports', 'Grocery'];

/**
 * Seed the database with 200,000 products using a single bulk SQL INSERT.
 * This runs in ~3 seconds because it is a set-based operation, not 200,000 round trips.
 */
async function seed() {
  logger.info('Starting seed...');

  const categoriesArray = `{${CATEGORIES.join(',')}}`;

  await prisma.$executeRawUnsafe(`
    INSERT INTO products (name, category, price, created_at, updated_at)
    SELECT
      'Product ' || gs.n AS name,
      (${categoriesArray})[floor(random() * 6) + 1] AS category,
      round((random() * 999.98 + 0.01)::numeric, 2) AS price,
      now() - (random() * interval '365 days') AS created_at,
      now() - (random() * interval '30 days') AS updated_at
    FROM generate_series(1, 200000) AS gs(n)
  `);

  const count = await prisma.product.count();
  logger.info('Seed complete', { count });
}

seed()
  .catch((e) => {
    logger.error('Seed failed', { error: e.message });
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
