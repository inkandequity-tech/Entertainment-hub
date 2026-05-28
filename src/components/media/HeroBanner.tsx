'use client'
import React, { useState, useEffect } from 'react'
import { MediaItem } from '@/types'
import { Play, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react'

interface HeroBannerProps {
  items: MediaItem[]
  onPlay: (item: MediaItem) => void
}

export default function HeroBanner({ items, onPlay }: HeroBannerProps) {
  const [idx, setIdx] = useState(0)
  const [imgError, setImgError] = useState(false)

  const item = items[idx]

  useEffect(() => {
    setImgError(false)
  }, [idx])

  useEffect(() => {
    if (items.length <= 1) return
    const t = setTimeout(() => setIdx((i) => (i + 1) % items.length), 7000)
    return () => clearTimeout(t)
  }, [idx, items.length])

  if (!item) return null

  return (
    <div className="relative w-full aspect-[16/7] md:aspect-[21/8] rounded-2xl overflow-hidden mb-8 bg-hub-card">
      {/* BG image */}
      {!imgError ? (
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-hub-accent/30 to-hub-purple/30" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end md:justify-center p-5 md:p-10">
        <div className="max-w-lg">
          {/* Genre tags */}
          <div className="flex gap-2 mb-2 flex-wrap">
            {item.genre?.slice(0, 2).map((g) => (
              <span key={g} className="text-xs text-hub-text-dim border border-hub-border px-2 py-0.5 rounded-full">
                {g}
              </span>
            ))}
          </div>

          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight" style={{ fontFamily: 'var(--font-display)', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
            {item.title}
          </h1>

          <div className="flex items-center gap-3 mb-3">
            {item.rating && (
              <div className="flex items-center gap-1">
                <Star size={13} className="text-hub-gold fill-hub-gold" />
                <span className="text-hub-gold text-sm font-semibold">{item.rating}</span>
              </div>
            )}
            {item.year && <span className="text-hub-text-dim text-sm">{item.year}</span>}
            {item.duration && <span className="text-hub-text-dim text-sm">{item.duration}</span>}
          </div>

          <p className="text-hub-text-dim text-sm md:text-base leading-relaxed mb-4 line-clamp-2 md:line-clamp-3">
            {item.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => onPlay(item)}
              className="flex items-center gap-2 px-5 py-2.5 bg-hub-accent hover:bg-hub-accent-dim text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-hub-accent/30"
            >
              <Play size={18} fill="white" />
              <span>Play Now</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition-all duration-200 border border-white/20">
              <Info size={18} />
              <span className="hidden md:inline">More Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      {items.length > 1 && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)}
            className="w-7 h-7 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <ChevronLeft size={14} className="text-white" />
          </button>
          <div className="flex gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`rounded-full transition-all duration-300 ${i === idx ? 'w-4 h-1.5 bg-hub-accent' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/60'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIdx((i) => (i + 1) % items.length)}
            className="w-7 h-7 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <ChevronRight size={14} className="text-white" />
          </button>
        </div>
      )}
    </div>
  )
}
