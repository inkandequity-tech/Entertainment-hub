'use client'
import React from 'react'
import { navSections } from '@/lib/nav'
import { MediaCategory } from '@/types'
import { Home, Search } from 'lucide-react'

interface BottomNavProps {
  active: MediaCategory | 'home'
  onSelect: (section: MediaCategory | 'home') => void
  onSearch: () => void
}

// Show only top 4 sections + home + search
const TOP_SECTIONS = ['movies', 'music', 'tv', 'games']

export default function BottomNav({ active, onSelect, onSearch }: BottomNavProps) {
  const sections = navSections.filter((s) => TOP_SECTIONS.includes(s.id))

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-hub-surface/95 backdrop-blur-md border-t border-hub-border safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {/* Home */}
        <button
          onClick={() => onSelect('home')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
            active === 'home' ? 'text-hub-accent' : 'text-hub-text-dim'
          }`}
        >
          <Home size={20} strokeWidth={active === 'home' ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id as MediaCategory)}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all"
            style={{ color: active === s.id ? s.color : '#6b7280' }}
          >
            <span className="text-xl leading-none">{s.icon}</span>
            <span className="text-[10px] font-medium">{s.label}</span>
          </button>
        ))}

        {/* Search */}
        <button
          onClick={onSearch}
          className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-hub-text-dim transition-all"
        >
          <Search size={20} strokeWidth={1.5} />
          <span className="text-[10px] font-medium">Search</span>
        </button>
      </div>
    </nav>
  )
}
