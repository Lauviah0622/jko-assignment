import { FastifyInstance } from 'fastify';
import {
  CharitySearchSchema,
  charityQuerySchema,
  CharityResponseSchema,
  charityResponseSchema,
} from './schema';
import { Prisma } from '#prisma/client';

export default async function charityRoute(app: FastifyInstance) {
  app.get<{
    Querystring: CharitySearchSchema;
    Reply: CharityResponseSchema;
  }>(
    '/charity',
    {
      schema: {
        querystring: charityQuerySchema,
        response: {
          200: charityResponseSchema,
        },
      },
    },
    async (request) => {
      const { perPage = 0, page = 0, search, type } = request.query;

      type Query = Parameters<typeof app.prisma.items.findMany>[0];

      const query: Query = {
        orderBy: { createdAt: 'desc' },
      };

      if (perPage > 0 && page > 0) {
        query.skip = (page - 1) * perPage;
        query.take = perPage;
      }

      const AND = [] as Prisma.ItemsWhereInput[];

      if (type) {
        AND.push({
          types: {
            has: type,
          },
        });
      }

      if (search) {
        AND.push({
          name: {
            contains: search,
            mode: 'default',
          },
        });
      }

      query.where = {
        AND,
      };

      const items = await app.prisma.items.findMany(query);

      const hasNextPage = perPage > 0 ? items.length >= perPage : false;

      return {
        perPage: request.query?.perPage ?? 0,
        page: request.query?.page ?? 0,
        search: request.query?.search ?? '',
        hasNextPage,
        data: items,
      };
    },
  );

    app.setErrorHandler((er) => {
      console.log(er);
    });
}
