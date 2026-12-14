import {
  memo, useId, useLayoutEffect, useMemo, useRef, useState,
  type CSSProperties, type KeyboardEvent, type ReactNode, type SyntheticEvent,
} from 'react'
import { useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Book } from '@/data/books'
import { bookAppearance, sampleCover } from '@/lib/bookAppearance'
import { clampBookIndex, createShelfLayout, shelfSpineRatio } from '@/lib/shelfLayout'

const CENTER_TOLERANCE = 0.04
const SETTLE_TOLERANCE = 0.008
const MOBILE_SMOOTHING_MS = 45

const BookArt = memo(function BookArt({ book, children }: { book: Book; children?: ReactNode }) {
  const [palette, setPalette] = useState<ReturnType<typeof sampleCover>>()
  const [failed, setFailed] = useState({ cover: false, spine: false, back: false })
  const finishLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    if (!book.spineColor) setPalette(sampleCover(event.currentTarget, book.cover))
  }
  const appearance = bookAppearance(book, palette)
  const style = {
    '--book-color': appearance.background,
    '--book-ink': appearance.text,
    '--book-height-factor': appearance.height,
  } as CSSProperties

  return (
    <div className="shelf-art" style={style} aria-hidden={children ? undefined : true}>
      <div className="shelf-book-body">
        <div className="shelf-back shelf-face" aria-hidden="true">
          <span>{book.title}</span>
          {book.backImage && !failed.back && (
            <img src={book.backImage} alt="" loading="lazy" decoding="async"
              onError={() => setFailed((status) => ({ ...status, back: true }))} />
          )}
        </div>
        <div className="shelf-edge shelf-edge-right" aria-hidden="true" />
        <div className="shelf-edge shelf-edge-top" aria-hidden="true" />
        <div className="shelf-edge shelf-edge-bottom" aria-hidden="true" />
        <div className="shelf-spine shelf-face" data-layout={appearance.style} aria-hidden="true">
          <div className="shelf-spine-type">
            <span>{book.title}</span>
            <small>{book.author}</small>
          </div>
          {book.spineImage && !failed.spine && (
            <img src={book.spineImage} alt="" loading="lazy" decoding="async"
              onError={() => setFailed((status) => ({ ...status, spine: true }))} />
          )}
        </div>
        <div className="shelf-page-block" aria-hidden={children ? undefined : true}>
          <div className="shelf-paper-stack" />
          <div className="shelf-endpaper shelf-paper">{children}</div>
        </div>
        <div className="shelf-binding" aria-hidden="true" />
        <div className="shelf-hinge">
          <div className="shelf-cover shelf-face">
            <div className="shelf-cover-fallback" aria-hidden="true">
              <span>{book.title}</span><small>{book.author}</small>
            </div>
            {!failed.cover && (
              <img src={book.cover} alt=""
                loading="lazy" decoding="async" draggable={false}
                onLoad={finishLoad}
                onError={() => setFailed((status) => ({ ...status, cover: true }))} />
            )}
          </div>
          <div className="shelf-inside shelf-face" aria-hidden="true">
            <div className="shelf-paper-stack" />
            <div className="shelf-flyleaf shelf-paper" />
          </div>
        </div>
      </div>
    </div>
  )
})

function getScrollRange(scope: HTMLDivElement, scene: HTMLDivElement) {
  const style = getComputedStyle(scene)
  const top = parseFloat(style.top)
  const lead = parseFloat(style.scrollMarginBlockStart)
  return {
    start: window.scrollY + scope.getBoundingClientRect().top - top - lead,
    distance: scope.offsetHeight - scene.offsetHeight + lead,
  }
}

type BookCarouselProps = {
  books: readonly Book[]
  scrollToPosition: (top: number) => void
}

export default function BookCarousel({ books, scrollToPosition }: BookCarouselProps) {
  const scope = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [bounds, setBounds] = useState({ width: 0, height: 0 })
  const [position, setPosition] = useState(0)
  const [openSlot, setOpenSlot] = useState<number | null>(null)
  const pageId = useId()
  const keyboardHintId = useId()
  const closeButton = useRef<HTMLButtonElement>(null)
  const currentButton = useRef<HTMLButtonElement>(null)
  const restoreCover = useRef(false)
  const focusTarget = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()
  const steps = Math.max(0, books.length - 1)
  const active = clampBookIndex(Math.round(position), books.length)
  const selected = books[active]
  const centered = Math.abs(position - active) < CENTER_TOLERANCE
  const opened = active === openSlot
  const ratios = useMemo(() => books.map(shelfSpineRatio), [books])
  const layoutAt = useMemo(() => createShelfLayout(bounds.width, bounds.height, ratios), [bounds, ratios])
  const layout = layoutAt(reduceMotion ? active : position)
  // Keep the hinge over the shelf slot, nudging it inward if the swung cover needs room.
  const openCoverWidth = Math.min(layout.coverWidth, Math.max(1, (bounds.width - 24) / 2.08))
  const openScale = openCoverWidth / layout.coverWidth
  const spinePosition = (bounds.width - openCoverWidth) / 2
  const openShift = Math.max(0, openCoverWidth * 1.04 + 12 - spinePosition)

  useLayoutEffect(() => {
    const container = scope.current
    const sticky = scene.current
    const element = stage.current
    if (!container || !sticky || !element) return

    const mobile = window.matchMedia('(width < 48rem)')
    let frame: number | null = null
    let lastTime: number | null = null
    let rendered: number | null = null
    let range = getScrollRange(container, sticky)
    const update = (time: number) => {
      frame = null
      const { start, distance } = range
      const target = distance > 0 ? clampBookIndex((window.scrollY - start) * steps / distance, steps + 1) : 0
      const previous = rendered ?? target
      const gap = target - previous
      const smooth = mobile.matches && !reduceMotion && Math.abs(gap) > SETTLE_TOLERANCE && Math.abs(gap) < 2
      const elapsed = lastTime === null ? 1000 / 60 : Math.min(48, time - lastTime)
      rendered = smooth ? previous + gap * (1 - Math.exp(-elapsed / MOBILE_SMOOTHING_MS)) : target
      setPosition(rendered)
      setOpenSlot((slot) => slot !== null && Math.abs(target - slot) > 0.25 ? null : slot)
      lastTime = smooth ? time : null
      if (smooth) queueUpdate()
    }
    const queueUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }
    const measure = () => {
      range = getScrollRange(container, sticky)
      const { width, height: stageHeight } = element.getBoundingClientRect()
      const height = stageHeight - parseFloat(getComputedStyle(element).paddingBlockStart)
      setBounds((previous) => previous.width === width && previous.height === height ? previous : { width, height })
      queueUpdate()
    }
    const cancelFocus = () => { focusTarget.current = null }
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    observer.observe(element)
    observer.observe(document.body)
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', queueUpdate, { passive: true })
    window.addEventListener('wheel', cancelFocus, { passive: true })
    window.addEventListener('touchstart', cancelFocus, { passive: true })
    return () => {
      observer.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', queueUpdate)
      window.removeEventListener('wheel', cancelFocus)
      window.removeEventListener('touchstart', cancelFocus)
    }
  }, [steps, reduceMotion])

  useLayoutEffect(() => {
    if (focusTarget.current === active && centered) {
      currentButton.current?.focus({ preventScroll: true })
      focusTarget.current = null
    }
  }, [active, centered])

  useLayoutEffect(() => {
    if (opened) closeButton.current?.focus({ preventScroll: true })
    else if (restoreCover.current) {
      currentButton.current?.focus({ preventScroll: true })
      restoreCover.current = false
    }
  }, [opened])

  const closeBook = () => {
    restoreCover.current = true
    setOpenSlot(null)
  }

  const moveTo = (slot: number) => {
    const target = clampBookIndex(slot, books.length)
    if (target === active && centered) {
      currentButton.current?.focus({ preventScroll: true })
      return
    }
    if (!scope.current || !scene.current || steps === 0) return

    const { start, distance } = getScrollRange(scope.current, scene.current)
    focusTarget.current = target
    setOpenSlot(null)
    scrollToPosition(start + target * distance / steps)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && opened) {
      event.preventDefault()
      closeBook()
      return
    }
    if (event.target instanceof Element && event.target.closest('.shelf-open-page')) return
    const keys: Record<string, number> = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      Home: 0,
      End: steps,
    }
    if (!Object.hasOwn(keys, event.key)) return
    event.preventDefault()
    moveTo(keys[event.key])
  }

  if (!selected) return null

  return (
    <div ref={scope} className="shelf-scroll-scope">
      <div ref={scene} className="shelf-sticky" data-reading={opened || undefined} role="region" aria-roledescription="carousel" aria-label="Bookshelf"
        onKeyDown={onKeyDown}>
        <p id={keyboardHintId} className="sr-only">Scroll or use the left and right arrow keys to browse. Press Enter to open the selected book.</p>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {selected.title}, by {selected.author}. Book {active + 1} of {books.length}.
        </p>
        <div ref={stage} className="shelf-stage"
          style={{
            '--shelf-art-height': `${layout.artHeight}px`,
            '--jacket-width': `${layout.coverWidth}px`,
            '--open-jacket-width': `${openCoverWidth}px`,
            '--open-shelf-art-height': `${layout.artHeight * openScale}px`,
            '--open-book-shift': `${openShift}px`,
          } as CSSProperties}>
          <div className="shelf-track">
            {bounds.width > 0 && layout.slots.map(({ slot, center, width, angle, openness, buffer }) => {
              const book = books[slot]
              const current = slot === active
              const canOpen = current && centered
              const reading = current && opened
              const parked = buffer && !current
              const note = reading ? book.personalNote?.trim() : undefined
              const style = {
                '--shelf-center': `${center}px`,
                '--shelf-hit-width': `${width}px`,
                '--book-depth': `${layout.depths[slot]}px`,
                '--open-book-depth': `${layout.depths[slot] * openScale}px`,
                '--shelf-angle': `${angle}deg`,
                '--shelf-layer': reading ? 100 : 2 + Math.round(openness * 20),
                '--shelf-scale': 1 + 0.04 * openness,
                '--spine-tone': 0.79 + 0.21 * openness,
              } as CSSProperties
              return (
                <div key={book.id} className="shelf-volume" style={style}
                  data-current={current || undefined} data-open={reading || undefined} data-buffer={parked || undefined}
                  aria-hidden={parked || undefined} inert={parked || undefined}>
                  <BookArt key={book.cover} book={book}>
                    {reading && (
                      <section id={pageId} className="shelf-open-page" aria-label={book.title}>
                        <button ref={closeButton} type="button" className="shelf-page-close" aria-label="Close book" onClick={closeBook}>
                          <X size={17} aria-hidden="true" />
                        </button>
                        <div className="shelf-page-content" data-lenis-prevent={note ? '' : undefined}>
                          <p className="shelf-personal-note">{note || 'No notes here'}</p>
                        </div>
                      </section>
                    )}
                  </BookArt>
                  <button ref={current ? currentButton : undefined} type="button" className="shelf-volume-button"
                    hidden={reading} tabIndex={current ? 0 : -1}
                    aria-label={`${canOpen ? 'Open' : 'Show'} ${book.title}, by ${book.author}`}
                    aria-describedby={current ? keyboardHintId : undefined}
                    aria-expanded={current ? reading : undefined}
                    aria-controls={reading ? pageId : undefined}
                    onClick={(event) => {
                      if (!canOpen) {
                        moveTo(slot)
                        return
                      }
                      event.currentTarget.focus({ preventScroll: true })
                      setOpenSlot(slot)
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
