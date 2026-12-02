import { Response } from 'express'
import { z } from 'zod'
import { prisma } from '../config/database'
import { AuthRequest } from '../middleware/auth.middleware'

const favoriteSchema = z.object({
  destinationId: z.union([
    z.string().min(1),
    z.number().int(),
  ]),
})

export async function getFavorites(req: AuthRequest, res: Response) {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.userId! },
      orderBy: { createdAt: 'desc' },
    })

    return res.json({ favorites })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}

export async function addFavorite(req: AuthRequest, res: Response) {
  try {
    const parsed = favoriteSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid destination ID',
      })
    }

    const destinationId = String(parsed.data.destinationId)

    const favorite = await prisma.favorite.upsert({
      where: {
        userId_destinationId: {
          userId: req.userId!,
          destinationId,
        },
      },
      update: {},
      create: {
        userId: req.userId!,
        destinationId,
      },
    })

    return res.status(201).json({
      message: 'Destination added to favorites',
      favorite,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}


export async function removeFavorite(req: AuthRequest, res: Response) {
  try {
    const destinationId = req.params.destinationId

    if (typeof destinationId !== 'string') {
      return res.status(400).json({
        message: 'Invalid destination ID',
      })
    }

    const result = await prisma.favorite.deleteMany({
      where: {
        userId: req.userId!,
        destinationId,
      },
    })

    if (result.count === 0) {
      return res.status(404).json({
        message: 'Favorite not found',
      })
    }

    return res.json({
      message: 'Destination removed from favorites',
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Internal server error',
    })
  }
}
