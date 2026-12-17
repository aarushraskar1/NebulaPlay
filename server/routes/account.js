import { prisma } from '../lib/prisma.js'

export default async function accountRoutes(fastify) {
  fastify.get('/overview', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const userId = request.user.sub
    const [user, subscriptions, sessions] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, role: true, createdAt: true } }),
      prisma.subscription.findMany({ where: { userId }, include: { plan: true }, orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.gameSession.findMany({ where: { userId }, include: { game: true }, orderBy: { createdAt: 'desc' }, take: 8 }),
    ])
    if (!user) return reply.code(404).send({ error: 'Account not found.' })
    return { user, subscriptions, sessions, stats: { totalSessions: await prisma.gameSession.count({ where: { userId } }) } }
  })
}
