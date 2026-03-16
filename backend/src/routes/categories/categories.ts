import { FastifyInstance } from 'fastify';
import {
  CategoriesResponse,
  categoriesResponseSchema,
} from './schema';

export default async function categoriesRoute(app: FastifyInstance) {
  app.get<{
    Reply: CategoriesResponse;
  }>(
    '/categories',
    {
      schema: {
        response: {
          200: categoriesResponseSchema,
        },
      },
    },
    async () => {
      const categories = await app.prisma.itemTypes.findMany()

      return categories.map(({ key, name }) => ({
        key,
        name,
      }));
    },
  );
}
