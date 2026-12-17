import { z } from 'zod'
import { prisma } from '../lib/prisma.js'

export default async function waitlistRoutes(fastify) {
  fastify.post('/', async (request, reply) => {
    const parsed = z.object({ email: z.string().trim().email().max(254) }).safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ error: 'Enter a valid email address.' })
    const entry = await prisma.waitlistEntry.upsert({
      where: { email: parsed.data.email.toLowerCase() },
      update: {},
      create: { email: parsed.data.email.toLowerCase() },
    })
    return reply.code(201).send({ added: true, id: entry.id })
  })
}
