export type MediaCategory =
  | 'movies'
  | 'tv'
  | 'music'
  | 'podcasts'
  | 'books'
  | 'learning'
  | 'documentaries'
  | 'games'
  | 'adult'

export interface MediaItem {
  id: string
  title: string
  description: string
  thumbnail: string
  category: MediaCategory
  subcategory?: string
  embedUrl?: string
  externalUrl?: string
  duration?: string
  year?: number
  rating?: number
  tags?: string[]
  isFeatured?: boolean
  isNew?: boolean
  source?: string
  author?: string
  genre?: string[]
}

export interface NavSection {
  id: MediaCategory
  label: string
  icon: string
  color: string
}

export interface PlayerState {
  isOpen: boolean
  item: MediaItem | null
  isFullscreen: boolean
  isMiniPlayer: boolean
}

export interface UserPrefs {
  adultEnabled: boolean
  watchHistory: string[]
  favorites: string[]
  volume: number
}
