import { MediaItem, MediaCategory } from '@/types'
import { movies, tvShows } from './movies'
import { music, podcasts, books, learning, documentaries, games } from './content'

export const allContent: MediaItem[] = [
  ...movies,
  ...tvShows,
  ...music,
  ...podcasts,
  ...books,
  ...learning,
  ...documentaries,
  ...games,
]

export const getByCategory = (category: MediaCategory): MediaItem[] => {
  return allContent.filter((item) => item.category === category)
}

export const getFeatured = (): MediaItem[] => {
  return allContent.filter((item) => item.isFeatured)
}

export const getNew = (): MediaItem[] => {
  return allContent.filter((item) => item.isNew)
}

export const searchContent = (query: string): MediaItem[] => {
  if (!query || query.length < 2) return []
  const q = query.toLowerCase()
  return allContent.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.genre?.some((g) => g.toLowerCase().includes(q)) ||
      item.tags?.some((t) => t.toLowerCase().includes(q)) ||
      item.author?.toLowerCase().includes(q)
  )
}

export { movies, tvShows, music, podcasts, books, learning, documentaries, games }
