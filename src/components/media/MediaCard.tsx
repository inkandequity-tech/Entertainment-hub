'use client'
import React, { useState } from 'react'
import { MediaItem } from '@/types'
import { Play, Heart, ExternalLink, Star } from 'lucide-react'

interface MediaCardProps {
  item: MediaItem
  onPlay: (item: MediaItem) => void
  isFavorite?: boolean
  onToggleFavorite?: (id: string) => void
  size?: 'sm' | 'md' | 'lg'
}

export default function MediaCard({
  item,
  onPlay,
  isFavorite,
  onToggleFavorite,
  size = 'md',
}: MediaCardProps) {
  const [imgError, setImgError] = useState(false)
  const [hovered, setHovered] = useState(false)

  const sizeClasses = {
    sm: 'w-36 md:w-44',
    md: 'w-44 md:w-52',
    lg: 'w-56 md:w-64',
  }

  const fallbackBg = [
    'from-red-900 to-red-700',
    'from-purple-900 to-purple-700',
    'from-blue-900 to-blue-700',
    'from-emerald-900 to-emerald-700',
    'from-amber-900 to-amber-700',
  ]
  const bg = fallbackBg[item.id.charCodeAt(item.id.length - 1) % fallbackBg.length]

  return (
    <div
      className={`${sizeClasses[size]} flex-shrink-0 group cursor-pointer`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(item)}
    >
      {/* Thumbnail */}
      <div className="relative rounded-xl overflow-hidden aspect-video bg-hub-card border border-hub-border transition-all duration-300 group-hover:border-hub-accent group-hover:shadow-lg group-hover:shadow-hub-accent/20 group-hover:scale-105">
        {!imgError ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${bg} flex items-center justify-center`}>
            <span className="text-3xl">{item.category === 'music' ? '🎵' : item.category === 'books' ? '📚' : item.category === 'games' ? '🎮' : '▶'}</span>
          </div>
        )}

        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-200 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-hub-accent flex items-center justify-center shadow-lg">
              <Play size={20} className="text-white ml-0.5" fill="white" />
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {item.isNew && (
            <span className="px-1.5 py-0.5 bg-hub-accent text-white text-[10px] font-bold rounded uppercase tracking-wider">New</span>
          )}
          {item.isFeatured && (
            <span className="px-1.5 py-0.5 bg-hub-gold text-black text-[10px] font-bold rounded uppercase tracking-wider">Featured</span>
          )}
        </div>

        {/* Favorite button */}
        {onToggleFavorite && (
          <button
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-7 h-7 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite(item.id)
            }}
          >
            <Heart
              size={13}
              className={isFavorite ? 'text-hub-accent fill-hub-accent' : 'text-white'}
            />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="mt-2 px-0.5">
        <h3 className="text-hub-text text-sm font-medium truncate group-hover:text-hub-accent transition-colors">{item.title}</h3>
        <div className="flex items-center gap-2 mt-0.5">
          {item.rating && (
            <div className="flex items-center gap-0.5">
              <Star size={10} className="text-hub-gold fill-hub-gold" />
              <span className="text-hub-text-dim text-xs">{item.rating}</span>
            </div>
          )}
          {item.year && <span className="text-hub-text-dim text-xs">{item.year}</span>}
          {item.duration && <span className="text-hub-text-dim text-xs">{item.duration}</span>}
        </div>
        {item.genre && item.genre.length > 0 && (
          <p className="text-hub-muted text-xs mt-0.5 truncate">{item.genre.slice(0, 2).join(' · ')}</p>
        )}
      </div>
    </div>
  )
}
