import { createApp } from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`\n✦ Trisheya Atelier API listening on http://localhost:${env.port}`);
  console.log(`  Database: PostgreSQL (Prisma ORM)`);
  console.log(`  Environment: ${env.nodeEnv}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
