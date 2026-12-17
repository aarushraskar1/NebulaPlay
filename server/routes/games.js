import { prisma } from '../lib/prisma.js'

export default async function gameRoutes(fastify) {
  fastify.get('/', async (request) => {
    const search = String(request.query.search || '').trim()
    const genre = String(request.query.genre || '').trim()
    const where = { published: true }
    if (search) where.OR = [{ title: { contains: search, mode: 'insensitive' } }, { summary: { contains: search, mode: 'insensitive' } }]
    if (genre && genre !== 'All') where.genre = { contains: genre, mode: 'insensitive' }
    const games = await prisma.game.findMany({ where, orderBy: [{ featured: 'desc' }, { rating: 'desc' }] })
    return { games }
  })

  fastify.get('/:slug', async (request, reply) => {
    const game = await prisma.game.findUnique({ where: { slug: request.params.slug } })
    if (!game || !game.published) return reply.code(404).send({ error: 'Game not found.' })
    return { game }
  })
}
