import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '@/data/profile'
import { CHAPTERS, CV_BUTTON_LABEL } from '@/data/site'

interface TopBarProps {
  onOpenResume: () => void
  isDarkZone: boolean
  activeId: string
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
}

const NAV_LINKS = [CHAPTERS.work, CHAPTERS.story, CHAPTERS.frames, CHAPTERS.books]

function formatLocalTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return ''
  }
}

export function TopBar({ onOpenResume, isDarkZone, activeId, mobileOpen, onMobileOpenChange }: TopBarProps) {
  const [clock, setClock] = useState<string>(() => formatLocalTime())
  const menuToggle = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatLocalTime()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        onMobileOpenChange(false)
        menuToggle.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onMobileOpenChange])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onMobileOpenChange(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [onMobileOpenChange])

  const selectMobileChapter = (id: string) => {
    onMobileOpenChange(false)
    window.requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-[48] transition-colors duration-300 ${
          isDarkZone
            ? 'bg-[#090A0C]/92 text-[#F4F4F0] backdrop-blur-md border-b border-[#F4F4F0]/10'
            : 'bg-[#FAFAFA]/94 text-[#0D0E11] backdrop-blur-md border-b border-[#0D0E11]/[0.07]'
        }`}
      >
        <div className="swiss-frame top-bar-layout h-16 items-center justify-between">
          <div className="tabular-nums-mono flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs tracking-[0.04em] lg:col-span-4 lg:justify-self-start">
            <a
              href="#top"
              className="whitespace-nowrap font-medium transition-opacity hover:opacity-70"
              aria-label="Amil Ibrahimli, back to top"
              aria-current={activeId === 'top' ? 'location' : undefined}
              onClick={() => onMobileOpenChange(false)}
            >
              {PROFILE.fullName}
            </a>
            {clock && (
              <time
                dateTime={clock}
                className={
                  isDarkZone ? 'text-[#F4F4F0]/55' : 'text-[#525660]'
                }
              >
                {PROFILE.clockCity} · {clock}
              </time>
            )}
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 md:flex lg:col-span-8 lg:col-start-5 lg:justify-between"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={`text-sm font-normal whitespace-nowrap transition-colors ${
                  isDarkZone
                    ? 'text-[#F4F4F0]/75 hover:text-[#F4F4F0] aria-[current=location]:text-[#F4F4F0]'
                    : 'text-[#525660] hover:text-[#0D0E11] aria-[current=location]:text-[#0D0E11]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              aria-label={CV_BUTTON_LABEL}
              aria-haspopup="dialog"
              className={`cursor-pointer text-left text-sm font-normal transition-colors ${
                isDarkZone
                  ? 'text-[#F4F4F0]/75 hover:text-[#F4F4F0] aria-[current=location]:text-[#F4F4F0]'
                  : 'text-[#525660] hover:text-[#0D0E11] aria-[current=location]:text-[#0D0E11]'
              }`}
            >
              CV
            </button>
            <a
              href="#contact"
              aria-current={activeId === 'contact' ? 'location' : undefined}
              className={`inline-flex h-9 items-center px-4 text-xs font-medium tracking-[0.02em] whitespace-nowrap transition-colors lg:min-w-[5.25rem] lg:justify-center ${
                isDarkZone
                  ? 'bg-[#F4F4F0] text-[#090A0C] hover:bg-white'
                  : 'bg-[#0D0E11] text-white hover:bg-[#1D4ED8]'
              }`}
            >
              {CHAPTERS.contact.label}
            </a>
          </nav>

          <button
            type="button"
            ref={menuToggle}
            onClick={() => onMobileOpenChange(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="no-print fixed inset-0 top-16 z-[47] flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain bg-[#FAFAFA] px-[var(--swiss-inset)] py-6 sm:py-10 text-[#0D0E11] md:hidden"
          >
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={() => selectMobileChapter(item.id)}
                  className="flex items-baseline justify-between border-b border-[#0D0E11]/10 py-4 text-3xl font-medium tracking-[-0.03em]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="tabular-nums-mono text-xs text-ink-muted">
                    {item.number}
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onMobileOpenChange(false)
                  menuToggle.current?.focus()
                  onOpenResume()
                }}
                aria-label={CV_BUTTON_LABEL}
                aria-haspopup="dialog"
                className="flex cursor-pointer items-baseline justify-between border-b border-[#0D0E11]/10 py-4 text-left text-3xl font-medium tracking-[-0.03em]"
              >
                CV
              </button>
              <a
                href="#contact"
                aria-current={activeId === 'contact' ? 'location' : undefined}
                onClick={() => selectMobileChapter('contact')}
                className="mt-6 inline-flex h-12 items-center justify-center bg-[#0D0E11] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                {CHAPTERS.contact.label}
              </a>
            </nav>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#0D0E11]/10 pt-6 text-sm text-[#525660]">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.accessibleLabel}
                  className="hover:text-[#0D0E11]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
