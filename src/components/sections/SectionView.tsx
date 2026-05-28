'use client'
import React from 'react'
import { MediaCategory, MediaItem } from '@/types'
import { getByCategory, getFeatured } from '@/data'
import HeroBanner from '@/components/media/HeroBanner'
import Carousel from '@/components/media/Carousel'
import { navSections } from '@/lib/nav'

interface SectionViewProps {
  category: MediaCategory
  onPlay: (item: MediaItem) => void
  favorites: string[]
  onToggleFavorite: (id: string) => void
}

const SECTION_SUBTITLES: Record<MediaCategory, string> = {
  movies: 'Classic films and cinema from the public domain',
  tv: 'TV shows, series, and documentaries',
  music: 'Streams, radio, and music collections',
  podcasts: 'Top podcasts and audio content',
  books: 'Classic literature from Project Gutenberg',
  learning: 'Educational content and online courses',
  documentaries: 'Real stories and factual films',
  games: 'Browser games and interactive fun',
  adult: 'Adult content (18+)',
}

export default function SectionView({ category, onPlay, favorites, onToggleFavorite }: SectionViewProps) {
  const items = getByCategory(category)
  const featured = items.filter((i) => i.isFeatured)
  const newItems = items.filter((i) => i.isNew)
  const regular = items.filter((i) => !i.isFeatured && !i.isNew)
  const navInfo = navSections.find((s) => s.id === category)

  return (
    <div className="animate-fade-in">
      {/* Section header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">{navInfo?.icon}</span>
          <h1
            className="text-3xl font-bold text-hub-text"
            style={{ fontFamily: 'var(--font-display)', color: navInfo?.color }}
          >
            {navInfo?.label}
          </h1>
        </div>
        <p className="text-hub-text-dim text-sm ml-12">{SECTION_SUBTITLES[category]}</p>
      </div>

      {/* Hero banner if featured items */}
      {featured.length > 0 && (
        <HeroBanner items={featured} onPlay={onPlay} />
      )}

      {/* New items carousel */}
      {newItems.length > 0 && (
        <Carousel
          title="New & Trending"
          items={newItems}
          onPlay={onPlay}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          accent={navInfo?.color}
          icon="🔥"
        />
      )}

      {/* All items */}
      {regular.length > 0 && (
        <Carousel
          title={`All ${navInfo?.label}`}
          items={regular}
          onPlay={onPlay}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          accent={navInfo?.color}
        />
      )}

      {/* Featured again at bottom if large collection */}
      {featured.length > 0 && (
        <Carousel
          title="Featured Picks"
          items={featured}
          onPlay={onPlay}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          accent={navInfo?.color}
          icon="⭐"
        />
      )}

      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <span className="text-5xl">{navInfo?.icon}</span>
          <h2 className="text-hub-text text-xl font-semibold">Coming Soon</h2>
          <p className="text-hub-text-dim text-sm max-w-xs">
            Content for this section is being curated. Check back soon!
          </p>
        </div>
      )}
    </div>
  )
}
