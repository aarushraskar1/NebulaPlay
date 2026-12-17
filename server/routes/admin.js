import { z } from 'zod'
import { prisma } from '../lib/prisma.js'

const gameSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(100),
  summary: z.string().trim().min(5).max(240),
  description: z.string().trim().min(10),
  genre: z.string().trim().min(2).max(80),
  heroImage: z.string().url(),
  cardImage: z.string().url(),
  rating: z.number().min(0).max(5).optional(),
  players: z.string().max(60).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
})

export default async function adminRoutes(fastify) {
  fastify.get('/stats', { preHandler: [fastify.requireAdmin] }, async () => {
    const [users, games, activeSessions, subscriptions, waitlist] = await Promise.all([
      prisma.user.count(),
      prisma.game.count(),
      prisma.gameSession.count({ where: { status: { notIn: ['STOPPED', 'FAILED'] } } }),
      prisma.subscription.count({ where: { status: 'ACTIVE' } }),
      prisma.waitlistEntry.count(),
    ])
    const recentUsers = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: 'desc' }, take: 8,
    })
    return { stats: { users, games, activeSessions, subscriptions, waitlist }, recentUsers }
  })

  fastify.post('/games', { preHandler: [fastify.requireAdmin] }, async (request, reply) => {
    const parsed = gameSchema.safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message || 'Invalid game.' })
    const game = await prisma.game.create({ data: { ...parsed.data, platform: ['PC', 'Browser'], tags: [] } })
    return reply.code(201).send({ game })
  })

  fastify.patch('/games/:id', { preHandler: [fastify.requireAdmin] }, async (request, reply) => {
    const parsed = gameSchema.partial().safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message || 'Invalid game update.' })
    try {
      const game = await prisma.game.update({ where: { id: request.params.id }, data: parsed.data })
      return { game }
    } catch {
      return reply.code(404).send({ error: 'Game not found.' })
    }
  })
}
