import { PrismaClient } from './generated';

const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'],
});

export default prisma;
