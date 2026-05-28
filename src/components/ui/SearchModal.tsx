'use client'
import React, { useState, useEffect, useRef } from 'react'
import { MediaItem } from '@/types'
import { searchContent } from '@/data'
import { Search, X, Play } from 'lucide-react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onPlay: (item: MediaItem) => void
}

export default function SearchModal({ isOpen, onClose, onPlay }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<MediaItem[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
      setResults([])
    }
  }, [isOpen])

  useEffect(() => {
    const timer = setTimeout(() => {
      setResults(query.length >= 2 ? searchContent(query) : [])
    }, 200)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (!isOpen) return
      }
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 animate-fade-in" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-hub-surface border border-hub-border rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 p-4 border-b border-hub-border">
          <Search size={18} className="text-hub-muted flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search movies, music, books, games..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-hub-text placeholder-hub-muted outline-none text-base"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-hub-muted hover:text-hub-text">
              <X size={16} />
            </button>
          )}
          <button onClick={onClose} className="text-hub-muted hover:text-hub-text text-xs border border-hub-border px-2 py-1 rounded-lg">
            Esc
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {query.length < 2 && (
            <div className="p-8 text-center text-hub-text-dim text-sm">
              Type at least 2 characters to search...
            </div>
          )}
          {query.length >= 2 && results.length === 0 && (
            <div className="p-8 text-center text-hub-text-dim text-sm">
              No results found for &quot;{query}&quot;
            </div>
          )}
          {results.map((item) => (
            <button
              key={item.id}
              onClick={() => { onPlay(item); onClose() }}
              className="w-full flex items-center gap-3 p-3 hover:bg-hub-card transition-colors text-left border-b border-hub-border/50 last:border-0"
            >
              <div className="w-14 h-10 rounded-lg overflow-hidden bg-hub-card flex-shrink-0">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-hub-text text-sm font-medium truncate">{item.title}</p>
                <p className="text-hub-muted text-xs capitalize">{item.category} · {item.genre?.slice(0, 2).join(', ')}</p>
              </div>
              <Play size={14} className="text-hub-accent flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
