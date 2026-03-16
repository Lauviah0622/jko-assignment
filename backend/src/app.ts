import Fastify from 'fastify';
import healthRoute from '#/routes/health';
import categoriesRoute from '#/routes/categories';
import charityRoute from '#/routes/donate/charity';
import prismaPlugin from '#/plugins/prisma';

export function build(opts = {}) {
  const app = Fastify(opts);

  app.register(prismaPlugin);
  app.register(healthRoute);
  app.register(categoriesRoute);
  app.register(charityRoute);

  app.addHook('onSend', async (req, reply, payload) => {
    reply.header('Access-Control-Allow-Origin', '*');

    return payload;
  });

  return app;
}
