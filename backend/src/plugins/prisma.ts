import { fastifyPlugin as fp } from 'fastify-plugin';
import { FastifyPluginAsync } from 'fastify';
import { PrismaClient } from '#prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';

declare module 'fastify' {
  interface FastifyInstance {
    prisma: PrismaClient
  }
}

const prismaPlugin: FastifyPluginAsync = async (fastify) => {
  
  if (!fastify.prisma) {
    dotenv.config();
    const connectionString = process.env.DATABASE_URL!;

    const adapter = new PrismaPg({
      connectionString,
    });

    const prisma = new PrismaClient({ adapter });

    fastify.decorate('prisma', prisma);
  }
};

export default fp(prismaPlugin, { name: 'prisma' });
