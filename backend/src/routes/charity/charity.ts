import { FastifyInstance } from 'fastify';
import { produce } from 'immer';
import {
  SearchQuery,
  searchQuerySchema,
  SearchResponse,
  searchResponseSchema,
} from './schema';
import { ItemsWhereInput } from '#prisma/models';
import { Prisma } from '#prisma/client';

export default async function charityRoute(app: FastifyInstance) {
  app.get<{
    Querystring: SearchQuery;
    Reply: SearchResponse;
  }>(
    '/charity',
    {
      schema: {
        querystring: searchQuerySchema,
        response: {
          200: searchResponseSchema,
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

      return {
        perPage: request.query?.perPage ?? 0,
        page: request.query?.page ?? 0,
        search: request.query?.search ?? '',
        data: items,
      };
    },
  );
}
