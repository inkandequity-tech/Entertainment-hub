'use client'
import { useState, useCallback } from 'react'
import { PlayerState, MediaItem } from '@/types'

const DEFAULT: PlayerState = {
  isOpen: false,
  item: null,
  isFullscreen: false,
  isMiniPlayer: false,
}

export function usePlayer() {
  const [player, setPlayer] = useState<PlayerState>(DEFAULT)

  const open = useCallback((item: MediaItem) => {
    setPlayer({ isOpen: true, item, isFullscreen: false, isMiniPlayer: false })
  }, [])

  const close = useCallback(() => {
    setPlayer(DEFAULT)
  }, [])

  const toggleFullscreen = useCallback(() => {
    setPlayer((p) => ({ ...p, isFullscreen: !p.isFullscreen, isMiniPlayer: false }))
  }, [])

  const toggleMini = useCallback(() => {
    setPlayer((p) => ({ ...p, isMiniPlayer: !p.isMiniPlayer, isFullscreen: false }))
  }, [])

  return { player, open, close, toggleFullscreen, toggleMini }
}
