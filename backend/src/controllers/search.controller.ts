import { Request, Response } from 'express'

export async function searchDestinations(req: Request, res: Response) {
  try {
    const backendUrl = process.env.BACKEND1_URL

    if (!backendUrl) {
      return res.status(503).json({
        message: 'Search service is not configured',
      })
    }

    const response = await fetch(`${backendUrl}/api/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
      signal: AbortSignal.timeout(15000),
    })

    const result = await response.json()

    if (!response.ok) {
      return res.status(response.status).json(result)
    }

    return res.json(result)
  } catch (error) {
    console.error('Search service error:', error)

    return res.status(502).json({
      message: 'Search service is currently unavailable',
    })
  }
}
