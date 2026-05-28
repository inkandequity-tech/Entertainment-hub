'use client'
import React from 'react'
import { navSections } from '@/lib/nav'
import { MediaCategory } from '@/types'
import { Search, Tv2 } from 'lucide-react'

interface SidebarProps {
  active: MediaCategory | 'home'
  onSelect: (section: MediaCategory | 'home') => void
  onSearch: () => void
  adultEnabled: boolean
}

export default function Sidebar({ active, onSelect, onSearch, adultEnabled }: SidebarProps) {
  const visibleSections = navSections.filter(
    (s) => s.id !== 'adult' || adultEnabled
  )

  return (
    <aside className="hidden md:flex flex-col w-56 bg-hub-surface border-r border-hub-border fixed top-0 left-0 h-full z-30 py-6">
      {/* Logo */}
      <div
        className="flex items-center gap-2.5 px-5 mb-8 cursor-pointer"
        onClick={() => onSelect('home')}
      >
        <div className="w-8 h-8 rounded-lg bg-hub-accent flex items-center justify-center">
          <Tv2 size={18} className="text-white" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          EntHub
        </span>
      </div>

      {/* Search */}
      <button
        onClick={onSearch}
        className="mx-3 mb-4 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-hub-card border border-hub-border hover:border-hub-accent/50 transition-all text-hub-text-dim hover:text-hub-text group"
      >
        <Search size={15} />
        <span className="text-sm">Search...</span>
        <kbd className="ml-auto text-[10px] bg-hub-border px-1.5 py-0.5 rounded text-hub-muted">⌘K</kbd>
      </button>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
        <button
          onClick={() => onSelect('home')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
            active === 'home'
              ? 'bg-hub-accent text-white shadow-md shadow-hub-accent/20'
              : 'text-hub-text-dim hover:text-hub-text hover:bg-hub-card'
          }`}
        >
          <span>🏠</span>
          <span>Home</span>
        </button>

        {visibleSections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSelect(section.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              active === section.id
                ? 'text-white shadow-md'
                : 'text-hub-text-dim hover:text-hub-text hover:bg-hub-card'
            }`}
            style={active === section.id ? { backgroundColor: section.color + '33', color: section.color } : {}}
          >
            <span>{section.icon}</span>
            <span>{section.label}</span>
            {active === section.id && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: section.color }} />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 mt-4 pt-4 border-t border-hub-border">
        <p className="text-hub-muted text-xs text-center leading-relaxed">
          Entertainment Hub<br />
          <span className="text-hub-border">v1.0.0</span>
        </p>
      </div>
    </aside>
  )
}
