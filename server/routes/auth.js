import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
})
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
})

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl }
}

export default async function authRoutes(fastify) {
  fastify.post('/register', { config: { rateLimit: { max: 8, timeWindow: '1 minute' } } }, async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message || 'Invalid registration details.' })
    const { name, email, password } = parsed.data
    const normalizedEmail = email.toLowerCase()
    const exists = await prisma.user.findUnique({ where: { email: normalizedEmail } })
    if (exists) return reply.code(409).send({ error: 'An account with this email already exists.' })

    const passwordHash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({ data: { name, email: normalizedEmail, passwordHash } })
    const token = fastify.jwt.sign({ sub: user.id, role: user.role })
    return reply.code(201).send({ token, user: publicUser(user) })
  })

  fastify.post('/login', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ error: 'Enter a valid email and password.' })
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } })
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return reply.code(401).send({ error: 'Email or password is incorrect.' })
    }
    const token = fastify.jwt.sign({ sub: user.id, role: user.role })
    return { token, user: publicUser(user) }
  })

  fastify.get('/me', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await prisma.user.findUnique({ where: { id: request.user.sub }, select: { id: true, name: true, email: true, role: true, avatarUrl: true, createdAt: true } })
    if (!user) return reply.code(404).send({ error: 'Account not found.' })
    return { user }
  })
}
