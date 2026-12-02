import { Response } from 'express'
import { z } from 'zod'
import { prisma } from '../config/database'
import { AuthRequest } from '../middleware/auth.middleware'

const profileSchema = z.object({
  name: z.string().trim().min(1),
  province: z.string().trim().optional(),
  bio: z.string().max(500).optional(),
})

export async function getProfile(req: AuthRequest, res: Response) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId! },
      select: {
        id: true,
        name: true,
        email: true,
        province: true,
        bio: true,
        createdAt: true,
      },
    })

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    return res.json({ user })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}

export async function updateProfile(req: AuthRequest, res: Response) {
  try {
    const parsed = profileSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid profile data',
        errors: parsed.error.flatten(),
      })
    }

    const user = await prisma.user.update({
      where: { id: req.userId! },
      data: parsed.data,
      select: {
        id: true,
        name: true,
        email: true,
        province: true,
        bio: true,
      },
    })

    return res.json({
      message: 'Profile updated successfully',
      user,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}
