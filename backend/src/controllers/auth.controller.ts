import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import { z } from 'zod'
import { prisma } from '../config/database'
import { generateToken } from '../utils/token'

const registerSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  password: z.string().min(8),
})

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
})

export async function register(req: Request, res: Response) {
  try {
    const parsed = registerSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid registration data',
        errors: parsed.error.flatten(),
      })
    }

    const { name, email, password } = parsed.data
    const normalizedEmail = email.toLowerCase()

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'Email is already registered',
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
        province: true,
        bio: true,
        createdAt: true,
      },
    })

    const token = generateToken(user.id)

    return res.status(201).json({
      message: 'Registration successful',
      token,
      user,
    })
  } catch (error) {
    console.error('Register error:', error)

    return res.status(500).json({
      message: 'Internal server error',
    })
  }
}

export async function login(req: Request, res: Response) {
  try {
    const parsed = loginSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid login data',
        errors: parsed.error.flatten(),
      })
    }

    const { email, password } = parsed.data

    const user = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase(),
      },
    })

    if (!user) {
      return res.status(401).json({
        message: 'Email or password is incorrect',
      })
    }

    const passwordValid = await bcrypt.compare(
      password,
      user.passwordHash,
    )

    if (!passwordValid) {
      return res.status(401).json({
        message: 'Email or password is incorrect',
      })
    }

    const token = generateToken(user.id)

    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        province: user.province,
        bio: user.bio,
      },
    })
  } catch (error) {
    console.error('Login error:', error)

    return res.status(500).json({
      message: 'Internal server error',
    })
  }
}
