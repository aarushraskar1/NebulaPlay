# NebulaPlay — Full-stack cloud gaming platform starter

NebulaPlay is a full-stack cloud-gaming product starter with a cinematic marketing site, player accounts, a catalogue, membership pages, session-request APIs, admin metrics, and integration boundaries for real billing and game streaming.

## Technology stack

### Frontend
- React 19 + Vite 8
- JavaScript ES modules
- React Router 7
- Tailwind CSS 4 (Vite plugin) plus authored CSS design system
- Motion for React for UI and 3D card interactions
- GSAP + ScrollTrigger for cinematic animation
- Lenis for smooth scrolling
- Zustand for client authentication state
- Lucide React icons

### Backend
- Node.js 22
- Fastify 5 REST API
- JWT authentication with @fastify/jwt
- bcryptjs password hashing
- Zod input validation
- Fastify CORS, Helmet, rate limiting and WebSocket plugins
- Stripe Checkout + webhook adapter (requires credentials and configured Price IDs)

### Data and infrastructure
- PostgreSQL 17
- Prisma ORM 6
- Redis 7 service included for future rate/session/cache use
- Docker Compose for local infrastructure
- GitHub Codespaces devcontainer
- GitHub Actions production build workflow

### Cloud gaming integration
- Streaming provider contract at `server/lib/streaming/MockStreamingProvider.js`
- Session request APIs and WebSocket signalling endpoint
- The included mock adapter deliberately does not fabricate a playable stream URL. A production deployment still needs GPU worker nodes, game images/licensing, a session scheduler, a low-latency streaming stack (for example, WebRTC with a TURN/STUN deployment), monitoring and regional capacity.

## Run in GitHub Codespaces

1. Open the repository and choose **Code → Codespaces → Create codespace**.
2. Select the `feat/full-platform` branch. The devcontainer includes the official Docker-in-Docker feature so Docker CLI and Compose are available inside the Codespace.
3. If you already created a Codespace before this Docker feature was added, run **Codespaces: Rebuild Container** from the VS Code Command Palette (`Ctrl+Shift+P`) and wait for the rebuild to finish. Rebuilding is required; a normal terminal restart will not install the feature.
4. Verify Docker is available:

```bash
docker version
docker compose version
```

5. In the Codespaces terminal:

```bash
cp .env.example .env
npm install
docker compose up -d postgres redis
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

6. Open forwarded port **5173** for the website. The API runs on port **3001**; check `/api/health`.

Codespaces forwards ports 5173, 3001, 5432 and 6379. Vite proxies `/api` to Fastify.

### Create an admin user

Before seeding, edit `.env` and set a unique `SEED_ADMIN_EMAIL` and strong `SEED_ADMIN_PASSWORD` (at least 12 characters recommended). Run:

```bash
npm run db:seed
```

Sign in with that account, then open `/admin`.

### Run locally

Requires Node.js 22.12+ and Docker.

```bash
git clone https://github.com/aarushraskar1/NebulaPlay.git
cd NebulaPlay
git switch feat/full-platform
cp .env.example .env
npm install
docker compose up -d postgres redis
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

### Useful commands

| Command | Purpose |
|---|---|
| `npm run dev` | Run Vite and Fastify together |
| `npm run dev:web` | Frontend only |
| `npm run dev:api` | API only |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Apply Prisma schema to dev database |
| `npm run db:seed` | Seed catalogue, plans and optional admin |
| `npm run build` | Build production frontend |
| `npm run start:api` | Start API without watch mode |

## Implemented application features

- Premium gaming-storefront homepage with charcoal surfaces, cinematic game photography, a restrained copper accent and custom SVG logo
- Artwork-first game catalogue with search and genre filtering
- Game detail pages
- Account registration, login and current-user endpoint
- Player dashboard with recent sessions and subscription status
- Membership plan catalogue
- Session request, status and stop endpoints
- Admin dashboard metrics and game create/update endpoints
- Persistent early-access waitlist endpoint
- Stripe subscription checkout and verified webhook handling when configured
- Health endpoint and development WebSocket signalling echo
- Consistent responsive styling across storefront, catalogue, auth, dashboard, membership, play and admin pages; reduced-motion support

## API route map

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | API and DB health |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/auth/me` | Yes | Current account |
| GET | `/api/games` | No | Catalogue and search |
| GET | `/api/games/:slug` | No | Game detail |
| GET | `/api/plans` | No | Membership plans |
| GET | `/api/account/overview` | Yes | Player overview |
| POST | `/api/sessions` | Yes | Request game session |
| GET | `/api/sessions/:id` | Yes | Read own session |
| DELETE | `/api/sessions/:id` | Yes | Stop own session |
| POST | `/api/waitlist` | No | Save an email |
| POST | `/api/billing/checkout` | Yes | Stripe Checkout |
| POST | `/api/billing/webhook` | Stripe signature | Subscription events |
| GET | `/api/admin/stats` | Admin | Admin metrics |
| POST | `/api/admin/games` | Admin | Create game |
| PATCH | `/api/admin/games/:id` | Admin | Update game |
| WS | `/api/streaming/signal` | No (dev echo only) | Signalling prototype |

## Important production work still required

This repo is a runnable product foundation, not a live commercial cloud-gaming network. Do not advertise 4K/120 FPS or real-time game streaming until it is measured and delivered by your infrastructure. Before production: configure a strong `JWT_SECRET`, TLS and production CORS; run Prisma migrations; set up backups, monitoring and secrets management; implement an authenticated WebRTC signalling broker and GPU session allocator; integrate and load-test a streaming provider; configure Stripe product Price IDs and webhook; and complete security, abuse, licensing and capacity reviews.

The waitlist uses PostgreSQL. Stripe billing is disabled unless `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and a Stripe Price ID per paid plan are configured. The game session API currently uses the explicit mock provider and cannot stream actual games yet.
