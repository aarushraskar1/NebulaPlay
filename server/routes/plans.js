import { prisma } from '../lib/prisma.js'

export default async function planRoutes(fastify) {
  fastify.get('/', async () => {
    const plans = await prisma.plan.findMany({ where: { active: true }, orderBy: { priceMonthly: 'asc' } })
    return { plans }
  })
}
