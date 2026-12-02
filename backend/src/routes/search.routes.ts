import { Router } from 'express'
import { searchDestinations } from '../controllers/search.controller'

const router = Router()

router.post('/', searchDestinations)

export default router