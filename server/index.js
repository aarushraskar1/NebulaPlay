import 'dotenv/config'
import { buildServer } from './app.js'

const app = await buildServer()
const port = Number(process.env.API_PORT || 3001)

try {
  await app.listen({ port, host: '0.0.0.0' })
} catch (error) {
  app.log.error(error)
  process.exit(1)
}
