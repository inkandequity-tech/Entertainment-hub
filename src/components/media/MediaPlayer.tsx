'use client'
import React, { useEffect } from 'react'
import { MediaItem } from '@/types'
import { X, Minimize2, Maximize2, ExternalLink, Minimize } from 'lucide-react'

interface MediaPlayerProps {
  item: MediaItem
  isFullscreen: boolean
  isMiniPlayer: boolean
  onClose: () => void
  onToggleFullscreen: () => void
  onToggleMini: () => void
}

export default function MediaPlayer({
  item,
  isFullscreen,
  isMiniPlayer,
  onClose,
  onToggleFullscreen,
  onToggleMini,
}: MediaPlayerProps) {
  // Escape key handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) onToggleFullscreen()
        else onClose()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isFullscreen, onClose, onToggleFullscreen])

  const embedUrl = item.embedUrl
  const isExternal = !item.embedUrl && item.externalUrl

  // Mini player
  if (isMiniPlayer) {
    return (
      <div className="fixed bottom-20 md:bottom-6 right-4 z-50 w-72 rounded-xl overflow-hidden shadow-2xl border border-hub-border bg-hub-surface animate-slide-in-right">
        <div className="relative aspect-video bg-black">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center">
              <span className="text-4xl">{item.category === 'books' ? '📖' : item.category === 'games' ? '🎮' : '▶'}</span>
              <p className="text-hub-text text-xs">{item.title}</p>
              {item.externalUrl && (
                <a href={item.externalUrl} target="_blank" rel="noopener noreferrer"
                  className="text-hub-accent text-xs flex items-center gap-1 hover:underline">
                  <ExternalLink size={10} /> Open externally
                </a>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between p-2 bg-hub-card">
          <p className="text-hub-text text-xs font-medium truncate max-w-[140px]">{item.title}</p>
          <div className="flex gap-1">
            <button onClick={onToggleMini} className="p-1.5 hover:bg-hub-border rounded-lg transition-colors">
              <Maximize2 size={13} className="text-hub-text-dim" />
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-hub-border rounded-lg transition-colors">
              <X size={13} className="text-hub-text-dim" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Fullscreen or modal
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${isFullscreen ? 'bg-black' : 'bg-black/80 backdrop-blur-md p-4 md:p-8'} animate-fade-in`}>
      <div className={`relative flex flex-col ${isFullscreen ? 'w-full h-full' : 'w-full max-w-4xl rounded-2xl overflow-hidden bg-hub-surface border border-hub-border shadow-2xl'}`}>
        {/* Header */}
        {!isFullscreen && (
          <div className="flex items-center justify-between p-4 border-b border-hub-border">
            <div>
              <h2 className="text-hub-text font-semibold text-lg leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                {item.title}
              </h2>
              {item.source && <p className="text-hub-muted text-xs mt-0.5">via {item.source}</p>}
            </div>
            <div className="flex items-center gap-2">
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-hub-border rounded-lg transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink size={17} className="text-hub-text-dim" />
                </a>
              )}
              <button onClick={onToggleMini} className="p-2 hover:bg-hub-border rounded-lg transition-colors" title="Mini player">
                <Minimize size={17} className="text-hub-text-dim" />
              </button>
              <button onClick={onToggleFullscreen} className="p-2 hover:bg-hub-border rounded-lg transition-colors" title="Fullscreen">
                <Maximize2 size={17} className="text-hub-text-dim" />
              </button>
              <button onClick={onClose} className="p-2 hover:bg-hub-border rounded-lg transition-colors" title="Close">
                <X size={17} className="text-hub-text-dim" />
              </button>
            </div>
          </div>
        )}

        {/* Fullscreen header */}
        {isFullscreen && (
          <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-4 bg-gradient-to-b from-black/80 to-transparent">
            <h2 className="text-white font-semibold">{item.title}</h2>
            <div className="flex gap-2">
              <button onClick={onToggleFullscreen} className="p-2 bg-black/40 hover:bg-black/60 rounded-lg transition-colors">
                <Minimize2 size={17} className="text-white" />
              </button>
              <button onClick={onClose} className="p-2 bg-black/40 hover:bg-black/60 rounded-lg transition-colors">
                <X size={17} className="text-white" />
              </button>
            </div>
          </div>
        )}

        {/* Player area */}
        <div className={`bg-black ${isFullscreen ? 'flex-1' : 'aspect-video'}`}>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              className="w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation allow-forms allow-popups"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center">
              <span className="text-6xl">
                {item.category === 'books' ? '📖' : item.category === 'games' ? '🎮' : '🎬'}
              </span>
              <h3 className="text-white text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-400 text-sm max-w-md">{item.description}</p>
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-hub-accent hover:bg-hub-accent-dim text-white font-semibold rounded-lg transition-all"
                >
                  <ExternalLink size={18} />
                  Open {item.category === 'books' ? 'Book' : item.category === 'games' ? 'Game' : 'Content'}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Description footer */}
        {!isFullscreen && item.description && (
          <div className="p-4 border-t border-hub-border">
            <p className="text-hub-text-dim text-sm leading-relaxed line-clamp-2">{item.description}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              {item.genre?.map((g) => (
                <span key={g} className="text-xs text-hub-text-dim border border-hub-border px-2 py-0.5 rounded-full">
                  {g}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
