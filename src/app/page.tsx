'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { MediaItem, MediaCategory } from '@/types'
import Sidebar from '@/components/layout/Sidebar'
import BottomNav from '@/components/layout/BottomNav'
import SearchModal from '@/components/ui/SearchModal'
import MediaPlayer from '@/components/media/MediaPlayer'
import HomeSection from '@/components/sections/HomeSection'
import SectionView from '@/components/sections/SectionView'
import AdultSection from '@/components/sections/AdultSection'
import { useUserPrefs } from '@/hooks/useUserPrefs'
import { usePlayer } from '@/hooks/usePlayer'
import { Search, Settings, Bell, Menu, X, Tv2, Shield } from 'lucide-react'
import { navSections } from '@/lib/nav'

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<MediaCategory | 'home'>('home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { prefs, loaded, toggleFavorite, addToHistory, toggleAdult } = useUserPrefs()
  const { player, open: openPlayer, close: closePlayer, toggleFullscreen, toggleMini } = usePlayer()

  const handlePlay = useCallback((item: MediaItem) => {
    openPlayer(item)
    addToHistory(item.id)
  }, [openPlayer, addToHistory])

  const handleSearch = useCallback(() => {
    setSearchOpen(true)
  }, [])

  // Cmd+K to open search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  if (!loaded) {
    return (
      <div className="min-h-screen bg-hub-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-hub-accent flex items-center justify-center animate-pulse">
            <Tv2 size={24} className="text-white" />
          </div>
          <p className="text-hub-text-dim text-sm">Loading Entertainment Hub...</p>
        </div>
      </div>
    )
  }

  const activeNavInfo = navSections.find((s) => s.id === activeSection)

  return (
    <div className="min-h-screen bg-hub-bg">
      {/* Sidebar */}
      <Sidebar
        active={activeSection}
        onSelect={setActiveSection}
        onSearch={handleSearch}
        adultEnabled={prefs.adultEnabled}
      />

      {/* Mobile overlay nav */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-64 bg-hub-surface border-r border-hub-border pt-6 pb-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-hub-accent flex items-center justify-center">
                  <Tv2 size={14} className="text-white" />
                </div>
                <span className="text-white font-bold">EntHub</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={18} className="text-hub-text-dim" />
              </button>
            </div>
            <nav className="px-3 space-y-0.5 overflow-y-auto h-full">
              <button
                onClick={() => { setActiveSection('home'); setMobileMenuOpen(false) }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === 'home' ? 'bg-hub-accent text-white' : 'text-hub-text-dim hover:bg-hub-card'}`}
              >
                <span>🏠</span><span>Home</span>
              </button>
              {navSections.map((s) => {
                if (s.id === 'adult' && !prefs.adultEnabled) return null
                return (
                  <button
                    key={s.id}
                    onClick={() => { setActiveSection(s.id); setMobileMenuOpen(false) }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === s.id ? 'text-white' : 'text-hub-text-dim hover:bg-hub-card'}`}
                    style={activeSection === s.id ? { backgroundColor: s.color + '33', color: s.color } : {}}
                  >
                    <span>{s.icon}</span><span>{s.label}</span>
                  </button>
                )
              })}
              {/* Adult toggle */}
              <div className="pt-2 mt-2 border-t border-hub-border">
                <button
                  onClick={() => { toggleAdult(); setMobileMenuOpen(false) }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-hub-text-dim hover:bg-hub-card transition-colors"
                >
                  <Shield size={14} />
                  <span>{prefs.adultEnabled ? 'Disable' : 'Enable'} Adult Section</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Main content area */}
      <main className="md:ml-56 min-h-screen">
        {/* Top header */}
        <header className="sticky top-0 z-20 bg-hub-bg/80 backdrop-blur-md border-b border-hub-border/50">
          <div className="flex items-center justify-between px-4 md:px-6 h-14">
            <div className="flex items-center gap-3">
              {/* Mobile menu button */}
              <button
                className="md:hidden w-8 h-8 rounded-lg bg-hub-card flex items-center justify-center"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={16} className="text-hub-text-dim" />
              </button>
              {/* Breadcrumb */}
              <div className="hidden md:flex items-center gap-2 text-sm">
                <span className="text-hub-muted">Entertainment Hub</span>
                <span className="text-hub-border">/</span>
                <span className="text-hub-text font-medium capitalize" style={activeNavInfo ? { color: activeNavInfo.color } : {}}>
                  {activeSection === 'home' ? 'Home' : activeNavInfo?.label}
                </span>
              </div>
              {/* Mobile logo */}
              <div className="md:hidden flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-hub-accent flex items-center justify-center">
                  <Tv2 size={13} className="text-white" />
                </div>
                <span className="text-white font-bold text-sm">EntHub</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSearch}
                className="flex items-center gap-2 px-3 py-1.5 bg-hub-card border border-hub-border hover:border-hub-accent/50 rounded-xl text-hub-text-dim hover:text-hub-text text-sm transition-all"
              >
                <Search size={14} />
                <span className="hidden md:inline text-sm">Search</span>
                <kbd className="hidden md:inline text-[10px] bg-hub-border px-1 py-0.5 rounded text-hub-muted">⌘K</kbd>
              </button>
              {/* Adult toggle desktop quick button */}
              <button
                onClick={toggleAdult}
                title={prefs.adultEnabled ? 'Disable adult section' : 'Enable adult section'}
                className={`hidden md:flex w-8 h-8 rounded-lg items-center justify-center border transition-all ${prefs.adultEnabled ? 'bg-hub-accent/20 border-hub-accent text-hub-accent' : 'bg-hub-card border-hub-border text-hub-muted hover:text-hub-text'}`}
              >
                <Shield size={14} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-4 md:px-6 py-6 pb-24 md:pb-8">
          {activeSection === 'home' && (
            <HomeSection
              onPlay={handlePlay}
              favorites={prefs.favorites}
              onToggleFavorite={toggleFavorite}
              watchHistory={prefs.watchHistory}
            />
          )}
          {activeSection === 'adult' && (
            <AdultSection
              enabled={prefs.adultEnabled}
              onEnable={toggleAdult}
              onDisable={toggleAdult}
            />
          )}
          {activeSection !== 'home' && activeSection !== 'adult' && (
            <SectionView
              category={activeSection}
              onPlay={handlePlay}
              favorites={prefs.favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </div>
      </main>

      {/* Bottom nav mobile */}
      <BottomNav
        active={activeSection}
        onSelect={setActiveSection}
        onSearch={handleSearch}
      />

      {/* Search modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onPlay={(item) => { handlePlay(item); setSearchOpen(false) }}
      />

      {/* Media player */}
      {player.isOpen && player.item && (
        <MediaPlayer
          item={player.item}
          isFullscreen={player.isFullscreen}
          isMiniPlayer={player.isMiniPlayer}
          onClose={closePlayer}
          onToggleFullscreen={toggleFullscreen}
          onToggleMini={toggleMini}
        />
      )}
    </div>
  )
}
