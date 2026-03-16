import Fastify from 'fastify';
import fp from 'fastify-plugin';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import charityRoute from './charity';

type MockFindMany = ReturnType<typeof vi.fn>;

function buildPrismaPlugin(findMany: MockFindMany) {
  return fp(async (app) => {
    app.decorate('prisma', {
      items: {
        findMany,
      },
    } as any);
  });
}

async function buildApp(findMany: MockFindMany) {
  const app = Fastify();

  await app.register(buildPrismaPlugin(findMany));
  await app.register(charityRoute);

  await app.ready();
  return app;
}

describe('GET /charity', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty data when no content', async () => {
    const findMany = vi.fn().mockResolvedValue([]);
    const app = await buildApp(findMany);

    const res = await app.inject({
      method: 'GET',
      url: '/charity?perPage=10&page=1',
    });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      perPage: 10,
      page: 1,
      search: '',
      hasNextPage: false,
      data: [],
    });

    expect(findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
      skip: 0,
      take: 10,
      where: {
        AND: [],
      },
    });

    await app.close();
  });

  it('handles first page with search and type filter', async () => {
    const mockItems = [
      {
        id: '1',
        name: 'Alpha Charity',
        types: ['food'],
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
      },
      {
        id: '2',
        name: 'Beta Charity',
        types: ['food'],
        createdAt: new Date('2025-12-31T00:00:00.000Z'),
      },
    ];

    const findMany = vi.fn().mockResolvedValue(mockItems);
    const app = await buildApp(findMany);

    const res = await app.inject({
      method: 'GET',
      url: '/charity?perPage=2&page=1&search=Charity&type=food',
    });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      perPage: 2,
      page: 1,
      search: 'Charity',
      hasNextPage: false, // 依照你目前實作，這裡會是 false
      data: mockItems.map((item) => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
      })),
    });

    expect(findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
      skip: 0,
      take: 2,
      where: {
        AND: [
          {
            types: {
              has: 'food',
            },
          },
          {
            name: {
              contains: 'Charity',
              mode: 'default',
            },
          },
        ],
      },
    });

    await app.close();
  });

  it('handles end page correctly', async () => {
    const date = new Date('2025-01-01T00:00:00.000Z').toISOString()
    const mockItems = [
      {
        id: '3',
        name: 'Last Charity',
        desc: '',
        avatar: 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/90.jpg',
        types: ['medical'],
        createdAt: date,
        updatedAt: date,
      },
    ];

    const findMany = vi.fn().mockResolvedValue(mockItems);
    const app = await buildApp(findMany);

    const res = await app.inject({
      method: 'GET',
      url: '/charity?perPage=10&page=3',
    });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      perPage: 10,
      page: 3,
      search: '',
      hasNextPage: false,
      data: mockItems.map((item) => ({
        ...item,
        createdAt: date,
      })),
    });

    expect(findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
      skip: 20,
      take: 10,
      where: {
        AND: [],
      },
    });

    await app.close();
  });

  it('returns 400 for invalid input', async () => {
    const findMany = vi.fn();
    const app = await buildApp(findMany);

    const res = await app.inject({
      method: 'GET',
      url: '/charity?perPage=abc&page=1',
    });

    expect(res.statusCode).toBe(400);
    expect(findMany).not.toHaveBeenCalled();

    await app.close();
  });
});