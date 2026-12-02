import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  userId?: string
}

export function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authentication token is required',
    })
  }

  const token = authHeader.split(' ')[1]
  const secret = process.env.JWT_SECRET

  if (!secret) {
    return res.status(500).json({
      message: 'JWT secret is not configured',
    })
  }

  try {
    const decoded = jwt.verify(token, secret) as { userId: string }

    req.userId = decoded.userId
    next()
  } catch {
    return res.status(401).json({
      message: 'Invalid or expired token',
    })
  }
}
