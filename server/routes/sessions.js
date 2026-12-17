import { prisma } from '../lib/prisma.js'
import { streamingProvider } from '../lib/streaming/MockStreamingProvider.js'

export default async function sessionRoutes(fastify) {
  fastify.post('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const gameId = request.body?.gameId
    if (!gameId) return reply.code(400).send({ error: 'A game is required.' })
    const game = await prisma.game.findFirst({ where: { id: gameId, published: true } })
    if (!game) return reply.code(404).send({ error: 'Game not found.' })

    const session = await prisma.gameSession.create({
      data: { userId: request.user.sub, gameId, status: 'REQUESTED', provider: process.env.STREAMING_PROVIDER || 'mock' },
      include: { game: true },
    })
    const allocation = await streamingProvider.startSession({ sessionId: session.id, game })
    const updated = await prisma.gameSession.update({
      where: { id: session.id },
      data: { provider: allocation.provider, providerId: allocation.providerId, status: allocation.status, streamUrl: allocation.streamUrl },
      include: { game: true },
    })
    return reply.code(202).send({ session: updated, message: allocation.message })
  })

  fastify.get('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const session = await prisma.gameSession.findFirst({
      where: { id: request.params.id, userId: request.user.sub },
      include: { game: true },
    })
    if (!session) return reply.code(404).send({ error: 'Session not found.' })
    return { session }
  })

  fastify.delete('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const session = await prisma.gameSession.findFirst({ where: { id: request.params.id, userId: request.user.sub } })
    if (!session) return reply.code(404).send({ error: 'Session not found.' })
    const stopped = await streamingProvider.stopSession({ sessionId: session.id, providerId: session.providerId })
    const updated = await prisma.gameSession.update({ where: { id: session.id }, data: { status: stopped.status, endedAt: new Date() } })
    return { session: updated }
  })
}
