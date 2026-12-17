import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const games = [
  {
    slug: 'eclipse-protocol', title: 'Eclipse Protocol',
    summary: 'A tactical sci-fi world on the edge of collapse.',
    description: 'Build your squad, explore a hostile frontier and master a changing battlefield in this cinematic tactical adventure.',
    genre: 'Action / Adventure', platform: ['PC', 'Mac', 'Browser'], tags: ['Featured', 'Co-op'],
    heroImage: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1600&q=85',
    cardImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=85',
    rating: 4.9, players: 'Co-op', featured: true,
  },
  {
    slug: 'horizon-drift', title: 'Horizon Drift',
    summary: 'Race beyond the horizon in a living open world.',
    description: 'Discover winding roads, hidden routes and a world built for speed. Tune your ride and challenge friends.',
    genre: 'Racing', platform: ['PC', 'Mac', 'Browser'], tags: ['Trending', 'Racing'],
    heroImage: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85',
    cardImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85',
    rating: 4.8, players: 'Multiplayer', featured: true,
  },
  {
    slug: 'shadowfall', title: 'Shadowfall',
    summary: 'A mysterious universe. An impossible mission.',
    description: 'Follow a lone explorer through surreal landscapes, ancient machines and a mystery that reshapes reality.',
    genre: 'Sci-fi / Adventure', platform: ['PC', 'Browser'], tags: ['Community pick'],
    heroImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=85',
    cardImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85',
    rating: 4.9, players: 'Single player', featured: true,
  },
  {
    slug: 'neon-district', title: 'Neon District', summary: 'Own the night in a city that never sleeps.',
    description: 'Move through a neon-lit city, make allies and shape your story in a fast-paced futuristic action world.',
    genre: 'Action', platform: ['PC', 'Mac', 'Browser'], tags: ['Action', 'Cyberpunk'],
    heroImage: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85',
    cardImage: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1000&q=85',
    rating: 4.7, players: 'Multiplayer',
  },
  {
    slug: 'frostborn', title: 'Frostborn', summary: 'Survive the frozen edge of a fantasy realm.',
    description: 'Gather your companions and face a winter that has swallowed kingdoms. Explore, craft and endure.',
    genre: 'Fantasy / RPG', platform: ['PC', 'Browser'], tags: ['Fantasy', 'RPG'],
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85',
    cardImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=85',
    rating: 4.6, players: 'Co-op',
  },
]

const plans = [
  { slug: 'starter', name: 'Starter', description: 'A first step into the Nebula.', priceMonthly: 0, priceYearly: 0, currency: 'INR', features: ['Browse the game library', 'Save your favourites', 'Community updates'], highlighted: false },
  { slug: 'pro', name: 'Pro', description: 'For players ready to go further.', priceMonthly: 799, priceYearly: 7990, currency: 'INR', features: ['Priority session queue', 'Up to 4K streaming*', 'Extended play sessions', 'Multi-device access'], highlighted: true },
  { slug: 'ultra', name: 'Ultra', description: 'The ultimate cloud gaming tier.', priceMonthly: 1499, priceYearly: 14990, currency: 'INR', features: ['All Pro benefits', 'Highest available stream quality*', 'Premium support', 'Early access drops'], highlighted: false },
]

async function main() {
  for (const game of games) {
    await prisma.game.upsert({ where: { slug: game.slug }, update: game, create: game })
  }
  for (const plan of plans) {
    await prisma.plan.upsert({ where: { slug: plan.slug }, update: plan, create: plan })
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminEmail && adminPassword && adminPassword !== 'change-this-before-deployment') {
    const passwordHash = await bcrypt.hash(adminPassword, 12)
    await prisma.user.upsert({
      where: { email: adminEmail.toLowerCase() },
      update: { role: 'ADMIN', passwordHash },
      create: { email: adminEmail.toLowerCase(), name: 'NebulaPlay Admin', passwordHash, role: 'ADMIN' },
    })
  }
  console.log('NebulaPlay seed complete.')
}

main().catch((error) => { console.error(error); process.exitCode = 1 }).finally(() => prisma.$disconnect())
