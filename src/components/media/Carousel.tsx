'use client'
import React, { useRef } from 'react'
import { MediaItem } from '@/types'
import MediaCard from './MediaCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselProps {
  title: string
  items: MediaItem[]
  onPlay: (item: MediaItem) => void
  favorites?: string[]
  onToggleFavorite?: (id: string) => void
  accent?: string
  icon?: string
}

export default function Carousel({
  title,
  items,
  onPlay,
  favorites = [],
  onToggleFavorite,
  accent = '#e50914',
  icon,
}: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = 300
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  if (items.length === 0) return null

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <h2 className="text-hub-text font-semibold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
            {title}
          </h2>
          <div className="h-0.5 w-8 rounded-full" style={{ background: accent }} />
        </div>
        <div className="hidden md:flex gap-1">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-hub-card border border-hub-border hover:bg-hub-border flex items-center justify-center transition-colors"
          >
            <ChevronLeft size={16} className="text-hub-text-dim" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-hub-card border border-hub-border hover:bg-hub-border flex items-center justify-center transition-colors"
          >
            <ChevronRight size={16} className="text-hub-text-dim" />
          </button>
        </div>
      </div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item) => (
          <MediaCard
            key={item.id}
            item={item}
            onPlay={onPlay}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  )
}
