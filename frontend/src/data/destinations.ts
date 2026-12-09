import rawDestinations from './rawDestinations.ts'
import DESTINATION_IMAGES from './destinationImages'

export type DestinationType =
  | 'alam'
  | 'pantai'
  | 'gunung'
  | 'budaya'
  | 'kuliner'
  | 'bahari'
  | 'sejarah'

export type PopularityLevel = 'sangat_populer' | 'populer' | 'tersembunyi'

export interface Destination {
  id: number
  slug: string
  destination: string
  province: string
  type: DestinationType
  description: string
  best_time: string
  ticket_range: string
  popularity: PopularityLevel
  image: string
}

const SPECIFIC_IMAGES: Record<number, string> = {
  4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Danau_Laut_Tawar_Takengon.jpg/1920px-Danau_Laut_Tawar_Takengon.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20201021055703',
  7: 'https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&w=1200&q=85', // Danau Toba
  40: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=85', // Kota Tua Jakarta
  56: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=85', // Candi Borobudur
  76: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=85', // Gunung Bromo
  88: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85', // Nusa Penida
  103: 'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=85', // Pantai Pink Lombok
  143: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=85', // Raja Ampat
}

const TYPE_IMAGE_POOL: Record<DestinationType, string[]> = {
  alam: [
    'https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1200&q=85',
  ],
  pantai: [
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=85',
  ],
  gunung: [
    'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
  ],
  budaya: [
    'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=85',
  ],
  kuliner: [
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85',
    'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=85',
  ],
  bahari: [
    'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
  ],
  sejarah: [
    'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=85',
  ],
}

export const destinations: Destination[] = (
  rawDestinations as Array<Omit<Destination, 'image'>>
).map((item) => {
  const pool = TYPE_IMAGE_POOL[item.type]
  const fallback = pool[item.id % pool.length]

  return {
    ...item,
    image:
      DESTINATION_IMAGES[item.id] ??
      SPECIFIC_IMAGES[item.id] ??
      fallback,
  }
})

export const DESTINATION_BY_ID = new Map<number, Destination>(
  destinations.map((d) => [d.id, d]),
)

export const DESTINATION_BY_SLUG = new Map<string, Destination>(
  destinations.map((d) => [d.slug, d]),
)

export const PROVINCES: string[] = Array.from(
  new Set(destinations.map((d) => d.province)),
).sort((a, b) => a.localeCompare(b, 'id'))

export const CATEGORIES: ReadonlyArray<{ type: DestinationType; image: string; count: number }> = (
  ['alam', 'pantai', 'gunung', 'budaya', 'kuliner', 'bahari', 'sejarah'] as const
).map((type) => ({
  type,
  image: TYPE_IMAGE_POOL[type][0],
  count: destinations.filter((d) => d.type === type).length,
}))

export function getTicketGroup(item: Destination): 'Gratis' | 'Di bawah Rp50.000' | 'Rp50.000 ke atas' {
  const lower = item.ticket_range.toLowerCase()
  if (lower.startsWith('gratis') || lower === 'gratis') return 'Gratis'
  const numeric = [...item.ticket_range.matchAll(/\d[\d.]*/g)].map((m) =>
    Number(m[0].replaceAll('.', '')),
  )
  if (!numeric.length) return 'Gratis'
  return Math.min(...numeric) < 50000 ? 'Di bawah Rp50.000' : 'Rp50.000 ke atas'
}

export function getBestTimeGroup(
  item: Destination,
): 'Musim kemarau' | 'Sepanjang tahun' | 'Pagi / sore hari' | 'Musim tertentu' {
  const lower = item.best_time.toLowerCase()
  if (lower.includes('sepanjang tahun')) return 'Sepanjang tahun'
  if (lower.includes('pagi') || lower.includes('sore') || lower.includes('malam')) {
    return 'Pagi / sore hari'
  }
  if (lower.includes('kemarau') || lower.includes('mei') || lower.includes('april')) {
    return 'Musim kemarau'
  }
  return 'Musim tertentu'
}
