import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'

const PAGE_SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

export function usePageScroll() {
  const scrollRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const scroll: Lenis = new Lenis({
      autoRaf: true,
      lerp: 0.15,
      syncTouch: false,
      prevent: (node) => node.matches('dialog[open], [aria-modal="true"]'),
      virtualScroll: ({ event, deltaX, deltaY }) => {
        if (event.defaultPrevented || scroll.prefersReducedMotion) return false
        if (event.type !== 'wheel') return true
        if (event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY)) return false

        // A native page jump can land before Lenis receives its scroll event.
        if (Math.abs(scroll.actualScroll - scroll.animatedScroll) > 2) scroll.reset()
        return true
      },
    })
    scrollRef.current = scroll

    const root = document.documentElement
    const syncScrollLock = () => {
      if (root.hasAttribute('data-dialog-open')) scroll.stop()
      else scroll.start()
    }
    const lockObserver = new MutationObserver(syncScrollLock)
    lockObserver.observe(root, { attributeFilter: ['data-dialog-open'] })
    syncScrollLock()

    // Let native fragment links keep their hash, focus behavior, and header offset.
    const onAnchorClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) scroll.reset()
    }
    const onPageKey = (event: KeyboardEvent) => {
      if (!event.defaultPrevented && scroll.isScrolling === 'smooth' && PAGE_SCROLL_KEYS.has(event.key)) {
        scroll.reset()
      }
    }
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionPreferenceChange = () => {
      if (motionPreference.matches) scroll.reset()
    }
    motionPreference.addEventListener('change', onMotionPreferenceChange)
    window.addEventListener('click', onAnchorClick)
    window.addEventListener('keydown', onPageKey)

    return () => {
      motionPreference.removeEventListener('change', onMotionPreferenceChange)
      window.removeEventListener('click', onAnchorClick)
      window.removeEventListener('keydown', onPageKey)
      lockObserver.disconnect()
      scrollRef.current = null
      scroll.destroy()
    }
  }, [])

  return useCallback((destination: string | number, immediate = false) => {
    const target = typeof destination === 'string' ? document.getElementById(destination) : destination
    if (target === null) return

    const scroll = scrollRef.current
    if (scroll) {
      scroll.reset()
      scroll.scrollTo(target, { immediate })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
    } else {
      target.scrollIntoView({ block: 'start' })
    }
  }, [])
}
