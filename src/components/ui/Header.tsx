import React from 'react'

export function Header() {
  return (
    <header className="flex items-center justify-between py-4 px-6 border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-accent/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-accent" fill="currentColor">
            <path d="M12 2L8 8v14h3v-8h2v8h3V8L12 2zm-1 4l1-1.5L13 6l-1 1.5L11 6z" />
          </svg>
        </div>
        <div>
          <h1 className="font-display text-lg font-semibold tracking-wide text-white">
            ANZUG
          </h1>
          <p className="text-[10px] text-white/40 tracking-[0.2em] uppercase">
            Konfigurator
          </p>
        </div>
      </div>
    </header>
  )
}
