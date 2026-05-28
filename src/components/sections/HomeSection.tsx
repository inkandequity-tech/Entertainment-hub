'use client'
import React from 'react'
import { MediaItem } from '@/types'
import { getFeatured, getNew, movies, music, podcasts, learning, games } from '@/data'
import HeroBanner from '@/components/media/HeroBanner'
import Carousel from '@/components/media/Carousel'

interface HomeSectionProps {
  onPlay: (item: MediaItem) => void
  favorites: string[]
  onToggleFavorite: (id: string) => void
  watchHistory: string[]
}

export default function HomeSection({ onPlay, favorites, onToggleFavorite, watchHistory }: HomeSectionProps) {
  const featured = getFeatured()
  const newContent = getNew()

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <HeroBanner items={featured.slice(0, 5)} onPlay={onPlay} />

      {/* New & Trending */}
      {newContent.length > 0 && (
        <Carousel
          title="New & Trending"
          items={newContent}
          onPlay={onPlay}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          accent="#e50914"
          icon="🔥"
        />
      )}

      {/* Movies */}
      <Carousel
        title="Movies"
        items={movies}
        onPlay={onPlay}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        accent="#e50914"
        icon="🎬"
      />

      {/* Music */}
      <Carousel
        title="Music & Radio"
        items={music}
        onPlay={onPlay}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        accent="#7c3aed"
        icon="🎵"
      />

      {/* Learning */}
      <Carousel
        title="Learn Something New"
        items={learning}
        onPlay={onPlay}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        accent="#059669"
        icon="🎓"
      />

      {/* Podcasts */}
      <Carousel
        title="Top Podcasts"
        items={podcasts}
        onPlay={onPlay}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        accent="#0891b2"
        icon="🎙️"
      />

      {/* Games */}
      <Carousel
        title="Games"
        items={games}
        onPlay={onPlay}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        accent="#dc2626"
        icon="🎮"
      />

      {/* Favorites */}
      {favorites.length > 0 && (
        <Carousel
          title="Your Favorites"
          items={[...movies, ...music, ...podcasts, ...learning, ...games].filter((i) => favorites.includes(i.id))}
          onPlay={onPlay}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          accent="#f5c518"
          icon="❤️"
        />
      )}
    </div>
  )
}
