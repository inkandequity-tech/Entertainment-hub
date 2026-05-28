'use client'
import React, { useState } from 'react'
import { Lock, Shield, Eye, EyeOff } from 'lucide-react'

interface AdultSectionProps {
  enabled: boolean
  onEnable: () => void
  onDisable: () => void
}

export default function AdultSection({ enabled, onEnable, onDisable }: AdultSectionProps) {
  const [showConfirm, setShowConfirm] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  if (!enabled) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-hub-card border-2 border-hub-border flex items-center justify-center">
          <Lock size={36} className="text-hub-muted" />
        </div>
        <div className="text-center max-w-sm">
          <h2 className="text-hub-text text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Adult Content
          </h2>
          <p className="text-hub-text-dim text-sm leading-relaxed">
            This section contains content intended for adults only (18+). All content is legal and embeddable. No tracking, no data stored beyond your local device.
          </p>
        </div>
        <div className="flex flex-col gap-3 items-center">
          <div className="flex items-center gap-2 text-hub-muted text-xs">
            <Shield size={13} />
            <span>Local-only preferences • No tracking • Legal content only</span>
          </div>
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="px-6 py-2.5 bg-hub-card border border-hub-border hover:border-hub-accent text-hub-text font-semibold rounded-xl transition-all"
            >
              I am 18 or older — Continue
            </button>
          ) : (
            <div className="flex flex-col items-center gap-2 p-4 bg-hub-card rounded-xl border border-hub-border">
              <p className="text-hub-text text-sm font-semibold">Please confirm your age</p>
              <p className="text-hub-text-dim text-xs">By continuing you confirm you are 18+ years of age</p>
              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 text-sm text-hub-text-dim hover:text-hub-text border border-hub-border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={() => { onEnable(); setConfirmed(true) }}
                  className="px-4 py-2 text-sm bg-hub-accent text-white rounded-lg hover:bg-hub-accent-dim font-semibold"
                >
                  Confirm — I am 18+
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-hub-text text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Adult Content</h1>
          <p className="text-hub-muted text-sm mt-1 flex items-center gap-1.5">
            <Shield size={12} />
            Local-only • No tracking • Legal embeds only
          </p>
        </div>
        <button
          onClick={onDisable}
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-hub-text-dim border border-hub-border rounded-lg hover:bg-hub-card transition-colors"
        >
          <EyeOff size={12} />
          Disable Section
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Placeholder cards — blurred thumbnails */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-hub-card rounded-xl overflow-hidden border border-hub-border group cursor-pointer hover:border-hub-accent/50 transition-colors">
            <div className="relative aspect-video bg-gradient-to-br from-hub-border to-hub-card flex items-center justify-center">
              <div className="blur-sm w-full h-full absolute inset-0 bg-gradient-to-br from-red-900/30 to-purple-900/30" />
              <div className="relative z-10 flex flex-col items-center gap-1">
                <Eye size={20} className="text-hub-text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-hub-text-dim text-xs">Legal Content {i + 1}</p>
              <p className="text-hub-muted text-[10px] mt-0.5">Coming Soon</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-hub-muted text-xs text-center mt-8 leading-relaxed">
        Adult content integrations are being configured. This section will display legal, embeddable content from verified sources.<br />
        All browsing in this section is stored only in your device&apos;s local storage.
      </p>
    </div>
  )
}
