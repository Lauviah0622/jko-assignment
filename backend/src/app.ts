import Fastify from 'fastify'
import healthRoute from '#/routes/health'
import charityRoute from '#/routes/charity'
import prismaPlugin from "#/plugins/prisma";

export function build(opts = {}) {
  const app = Fastify(opts)

  app.register(prismaPlugin)
  app.register(healthRoute)
  app.register(charityRoute)

  return app
}