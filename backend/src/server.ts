import 'dotenv/config'
import app from './app'
import { prisma } from './config/database'

const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    await prisma.$connect()
    console.log('Database connected successfully')

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Indolens API running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
