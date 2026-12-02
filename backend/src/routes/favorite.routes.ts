import { Router } from 'express'
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from '../controllers/favorite.controller'
import { authenticateToken } from '../middleware/auth.middleware'

const router = Router()

router.use(authenticateToken)

router.get('/', getFavorites)
router.post('/', addFavorite)
router.delete('/:destinationId', removeFavorite)

export default router
