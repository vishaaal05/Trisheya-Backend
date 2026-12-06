import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl:
    process.env.DATABASE_URL || 'postgresql://vishal@localhost:5432/trisheya?schema=public',
  jwtSecret: process.env.JWT_SECRET || 'trisheya_atelier_dev_secret_2026',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
} as const;
