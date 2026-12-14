import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUp, Menu, X } from 'lucide-react'

/**
 * Inspired by onur.design's signature bottom floating capsule dock
 * & Aceternity UI Floating Dock.
 */

export interface ChapterDef {
  id: string
  number: string
  label: string
  subtitle: string
  compactLabel?: string
}

interface FloatingChapterDockProps {
  chapters: readonly ChapterDef[]
  activeId: string
  scrollPercent: number
  onJump: (id: string) => void
  inert: boolean
}

export function FloatingChapterDock({
  chapters,
  activeId,
  scrollPercent,
  onJump,
  inert,
}: FloatingChapterDockProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const menuToggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (menuOpen) {
      const first = menu.current?.querySelector<HTMLButtonElement>('button')
      first?.focus({ preventScroll: true })
    }
  }, [menuOpen])

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId),
  )
  const current = chapters[activeIndex] ?? chapters[0]

  const jumpTo = (id: string) => {
    if (menuOpen) menuToggle.current?.focus({ preventScroll: true })
    setMenuOpen(false)
    onJump(id)
  }

  const goPrev = () => {
    const prev = chapters[Math.max(0, activeIndex - 1)]
    if (prev) jumpTo(prev.id)
  }

  const goNext = () => {
    const next = chapters[Math.min(chapters.length - 1, activeIndex + 1)]
    if (next) jumpTo(next.id)
  }

  return (
    <nav
      aria-label="Page sections"
      inert={inert}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuToggle.current?.focus()
        }
      }}
      className="no-print pointer-events-none fixed inset-x-0 bottom-6 z-[46] hidden md:block"
    >
      <div className="swiss-frame flex items-end justify-between gap-2">
        {/* Left chapter status capsule */}
        <div className="pointer-events-auto flex h-14 w-[7.5rem] shrink-0 items-center justify-between gap-1 rounded-full border border-white/15 bg-[#0D0E11]/92 pr-2 pl-3 text-white shadow-lg backdrop-blur-md sm:w-56 sm:gap-3 sm:pr-2.5 sm:pl-4">
          <div className="min-w-0">
            <p className="text-xs font-medium leading-tight text-white">
              {current.compactLabel ? (
                <><span className="sm:hidden">{current.compactLabel}</span><span className="hidden sm:inline">{current.label}</span></>
              ) : current.label}
            </p>
            <p className="hidden truncate text-[11px] leading-tight text-white/60 sm:block">
              {current.subtitle}
            </p>
          </div>
          <span
            role="img"
            aria-label={`${Math.round(scrollPercent)}% of page scrolled`}
            className="tabular-nums-mono inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-white/14 px-2 text-[11px] font-medium text-white"
          >
            {current.number}
          </span>
        </div>

        {/* Right controls capsule + popover index */}
        <div className="pointer-events-auto relative flex flex-col items-end">
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                ref={menu}
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
                className="mb-3 max-h-[calc(100dvh-10rem)] w-64 overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#0D0E11]/96 p-2 text-white shadow-2xl backdrop-blur-md"
              >
                <ul role="list" className="space-y-0.5">
                  {chapters.map((chapter) => {
                    const isActive = chapter.id === current.id
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          aria-current={isActive ? 'location' : undefined}
                          onClick={() => jumpTo(chapter.id)}
                          className={`flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-white text-[#0D0E11]'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{chapter.label}</span>
                          <span
                            className={`tabular-nums-mono text-[11px] ${
                              isActive ? 'text-[#0D0E11]/70' : 'text-white/60'
                            }`}
                          >
                            {chapter.number}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex h-14 items-center gap-0.5 rounded-full border border-white/15 bg-[#0D0E11]/92 px-1 sm:gap-1 sm:px-1.5 text-white shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous section"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors enabled:hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              ref={menuToggle}
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Hide sections' : 'Show sections'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#0D0E11] transition-colors hover:bg-[#E4E4E7]"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={activeIndex === chapters.length - 1}
              aria-label="Next section"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors enabled:hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
