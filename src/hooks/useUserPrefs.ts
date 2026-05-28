'use client'
import { useState, useEffect, useCallback } from 'react'
import { UserPrefs } from '@/types'

const DEFAULT_PREFS: UserPrefs = {
  adultEnabled: false,
  watchHistory: [],
  favorites: [],
  volume: 80,
}

export function useUserPrefs() {
  const [prefs, setPrefs] = useState<UserPrefs>(DEFAULT_PREFS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('hub_prefs')
      if (stored) {
        setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(stored) })
      }
    } catch {}
    setLoaded(true)
  }, [])

  const save = useCallback((next: UserPrefs) => {
    setPrefs(next)
    try {
      localStorage.setItem('hub_prefs', JSON.stringify(next))
    } catch {}
  }, [])

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = { ...prefs }
      if (next.favorites.includes(id)) {
        next.favorites = next.favorites.filter((f) => f !== id)
      } else {
        next.favorites = [id, ...next.favorites].slice(0, 100)
      }
      save(next)
    },
    [prefs, save]
  )

  const addToHistory = useCallback(
    (id: string) => {
      const next = { ...prefs }
      next.watchHistory = [id, ...next.watchHistory.filter((h) => h !== id)].slice(0, 50)
      save(next)
    },
    [prefs, save]
  )

  const toggleAdult = useCallback(() => {
    save({ ...prefs, adultEnabled: !prefs.adultEnabled })
  }, [prefs, save])

  return { prefs, loaded, toggleFavorite, addToHistory, toggleAdult }
}
