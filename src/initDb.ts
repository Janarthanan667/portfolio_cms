import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config'

async function initDb() {
  const payload = await getPayload({ config })
  payload.logger.info('Database schema initialized.')
  process.exit(0)
}

initDb().catch((err) => {
  console.error('DB init error:', err)
  process.exit(1)
})
