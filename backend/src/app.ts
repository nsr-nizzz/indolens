import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes'
import userRoutes from './routes/user.routes'
import favoriteRoutes from './routes/favorite.routes'
import searchRoutes from './routes/search.routes'

const app = express()

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  }),
)

app.use(express.json({ limit: '1mb' }))

app.get('/', (_req, res) => {
  res.json({
    message: 'Indolens Backend API',
    status: 'running',
  })
})

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'indolens-backend',
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/favorites', favoriteRoutes)
app.use('/api/search', searchRoutes)

app.use((_req, res) => {
  res.status(404).json({
    message: 'Endpoint not found',
  })
})

export default app