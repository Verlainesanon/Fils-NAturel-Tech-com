import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

export const prisma =
  globalForPrisma.prisma ??
  // Sur Vercel + Prisma Postgres, DATABASE_URL est la connexion directe
  // (5 connexions au plus en Free) : l'application passe par le pooler.
  new PrismaClient({ datasourceUrl: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
