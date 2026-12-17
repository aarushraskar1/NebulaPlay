import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import jwt from '@fastify/jwt'
import rateLimit from '@fastify/rate-limit'
import rawBody from 'fastify-raw-body'
import websocket from '@fastify/websocket'
import { prisma } from './lib/prisma.js'
import authRoutes from './routes/auth.js'
import gameRoutes from './routes/games.js'
import planRoutes from './routes/plans.js'
import accountRoutes from './routes/account.js'
import sessionRoutes from './routes/sessions.js'
import billingRoutes from './routes/billing.js'
import waitlistRoutes from './routes/waitlist.js'
import adminRoutes from './routes/admin.js'

export async function buildServer() {
  const app = Fastify({ logger: true, bodyLimit: 1_048_576 })
  const jwtSecret = process.env.JWT_SECRET || 'local-only-nebulaplay-secret-change-me-32chars'

  await app.register(helmet, { contentSecurityPolicy: false })
  await app.register(cors, {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'],
    credentials: true,
  })
  await app.register(rateLimit, { max: 180, timeWindow: '1 minute' })
  await app.register(jwt, { secret: jwtSecret })
  await app.register(rawBody, { field: 'rawBody', global: false, encoding: false, runFirst: true })
  await app.register(websocket)

  app.decorate('authenticate', async (request, reply) => {
    try {
      await request.jwtVerify()
    } catch {
      return reply.code(401).send({ error: 'Please sign in to continue.' })
    }
  })

  app.decorate('requireAdmin', async (request, reply) => {
    try {
      await request.jwtVerify()
      if (request.user.role !== 'ADMIN') {
        return reply.code(403).send({ error: 'Administrator access is required.' })
      }
    } catch {
      return reply.code(401).send({ error: 'Please sign in to continue.' })
    }
  })

  app.get('/api/health', async () => {
    let database = 'unavailable'
    try {
      await prisma.$queryRaw`SELECT 1`
      database = 'connected'
    } catch {}
    return { ok: true, service: 'nebulaplay-api', database, time: new Date().toISOString() }
  })

  await app.register(authRoutes, { prefix: '/api/auth' })
  await app.register(gameRoutes, { prefix: '/api/games' })
  await app.register(planRoutes, { prefix: '/api/plans' })
  await app.register(accountRoutes, { prefix: '/api/account' })
  await app.register(sessionRoutes, { prefix: '/api/sessions' })
  await app.register(billingRoutes, { prefix: '/api/billing' })
  await app.register(waitlistRoutes, { prefix: '/api/waitlist' })
  await app.register(adminRoutes, { prefix: '/api/admin' })

  app.get('/api/streaming/signal', { websocket: true }, (socket) => {
    socket.on('message', (raw) => {
      // Development-only signalling echo. Production must route messages through
      // an authenticated session broker and a real WebRTC streaming provider.
      try {
        const message = JSON.parse(raw.toString())
        socket.send(JSON.stringify({ type: 'signal-received', sessionId: message.sessionId || null }))
      } catch {
        socket.send(JSON.stringify({ type: 'error', message: 'Invalid signalling payload.' }))
      }
    })
  })

  app.addHook('onClose', async () => {
    await prisma.$disconnect()
  })

  return app
}
