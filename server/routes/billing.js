import Stripe from 'stripe'
import { prisma } from '../lib/prisma.js'

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null
  return new Stripe(process.env.STRIPE_SECRET_KEY)
}

export default async function billingRoutes(fastify) {
  fastify.post('/checkout', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const stripe = getStripe()
    if (!stripe) return reply.code(503).send({ error: 'Billing is not configured yet. Add Stripe keys and a Stripe Price ID to enable checkout.' })
    const plan = await prisma.plan.findFirst({ where: { id: request.body?.planId, active: true } })
    if (!plan) return reply.code(404).send({ error: 'Membership plan not found.' })
    if (!plan.stripePriceId) return reply.code(503).send({ error: 'This plan does not have a Stripe Price ID configured yet.' })

    const user = await prisma.user.findUnique({ where: { id: request.user.sub } })
    const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
    const checkout = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer_email: user.email,
      client_reference_id: user.id,
      line_items: [{ price: plan.stripePriceId, quantity: 1 }],
      metadata: { userId: user.id, planId: plan.id },
      subscription_data: { metadata: { userId: user.id, planId: plan.id } },
      success_url: `${baseUrl}/dashboard?billing=success`,
      cancel_url: `${baseUrl}/membership?billing=cancelled`,
    })
    return { url: checkout.url }
  })

  fastify.post('/webhook', { config: { rawBody: true } }, async (request, reply) => {
    const stripe = getStripe()
    const secret = process.env.STRIPE_WEBHOOK_SECRET
    if (!stripe || !secret) return reply.code(503).send({ error: 'Stripe webhook is not configured.' })

    let event
    try {
      event = stripe.webhooks.constructEvent(request.rawBody, request.headers['stripe-signature'], secret)
    } catch (error) {
      return reply.code(400).send({ error: `Webhook signature verification failed: ${error.message}` })
    }

    if (event.type === 'checkout.session.completed') {
      const checkout = event.data.object
      const userId = checkout.metadata?.userId
      const planId = checkout.metadata?.planId
      if (userId && planId && checkout.subscription) {
        const stripeSubscription = await stripe.subscriptions.retrieve(String(checkout.subscription))
        await prisma.subscription.upsert({
          where: { stripeSubscriptionId: stripeSubscription.id },
          update: { status: stripeSubscription.status.toUpperCase(), currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000) },
          create: {
            userId, planId, stripeSubscriptionId: stripeSubscription.id,
            status: stripeSubscription.status.toUpperCase(),
            currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
          },
        })
      }
    }

    if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object
      await prisma.subscription.updateMany({
        where: { stripeSubscriptionId: subscription.id },
        data: {
          status: subscription.status.toUpperCase(),
          currentPeriodEnd: subscription.current_period_end ? new Date(subscription.current_period_end * 1000) : null,
        },
      })
    }

    return { received: true }
  })
}
