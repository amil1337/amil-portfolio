import { lazy, Suspense, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'
import { CarouselDigits } from '@/components/ui/flex-carousel/CarouselDigits'
import { PhotoLightbox } from '@/components/ui/PhotoLightbox'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { PHOTOGRAPHY_FRAMES, PHOTO_UI } from '@/data/photography'
import { CHAPTERS, SECTION_COPY } from '@/data/site'

const FlexCarousel = lazy(() => import('@/components/ui/flex-carousel/FlexCarousel'))
const frames = PHOTOGRAPHY_FRAMES
const total = frames.length
const formatNumber = (number: number) => String(number).padStart(2, '0')
const wrapIndex = (index: number) => (index + total) % total
const mobileGalleryQuery = '(width < 48rem)'

function subscribeToMobileGallery(onChange: () => void) {
  const query = window.matchMedia(mobileGalleryQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const isMobileGallery = () => window.matchMedia(mobileGalleryQuery).matches

function PhotographyCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [webglUnavailable, setWebglUnavailable] = useState(false)
  const [photoStatuses, setPhotoStatuses] = useState<Partial<Record<number, 'ready' | 'error'>>>({})
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const nearViewport = useInView(stageRef, { once: true, margin: '1100px 0px' })
  const shouldReduceMotion = useReducedMotion()
  const mobile = useSyncExternalStore(subscribeToMobileGallery, isMobileGallery, () => false)
  const useStillCarousel = mobile || webglUnavailable || shouldReduceMotion || total === 1
  const current = frames[activeIndex]
  const selectedIndex = mobile ? activeIndex : focusedIndex ?? activeIndex
  const offsets = mobile || total === 1 ? [0] : total === 2 ? [0, 1] : [-1, 0, 1]

  const updatePhotoStatus = (index: number, status: 'ready' | 'error') => {
    setPhotoStatuses((statuses) => statuses[index] === status ? statuses : { ...statuses, [index]: status })
  }

  const step = (direction: -1 | 1) => {
    setFocusedIndex(null)
    setActiveIndex((index) => wrapIndex(index + direction))
  }

  const toggleStillFocus = (index: number) => {
    setActiveIndex(index)
    setFocusedIndex((focused) => focused === index ? null : index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      if (mobile) setPhotoIndex(activeIndex)
      else toggleStillFocus(activeIndex)
    } else if (event.key === 'Escape' && focusedIndex !== null) {
      event.preventDefault()
      setFocusedIndex(null)
    }
  }

  return (
    <div className="photography-carousel mt-9 sm:mt-12">
      <div ref={stageRef} className="photography-carousel-stage">
        <SwissGridGuides variant="dark" />
        {nearViewport && (useStillCarousel ? (
          <div
            className="photography-still-track"
            data-focused={!mobile && focusedIndex !== null || undefined}
            role="region"
            aria-roledescription="carousel"
            aria-label={PHOTO_UI.gallery}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={(event) => {
              const touch = event.touches[0]
              touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null
            }}
            onTouchEnd={(event) => {
              const start = touchStart.current
              touchStart.current = null
              const touch = event.changedTouches[0]
              if (!start || !touch) return
              const distanceX = touch.clientX - start.x
              const distanceY = touch.clientY - start.y
              if (Math.abs(distanceX) > Math.max(36, Math.abs(distanceY) * 1.4)) {
                step(distanceX > 0 ? -1 : 1)
              }
            }}
            onTouchCancel={() => { touchStart.current = null }}
          >
            {offsets.map((offset) => {
              const index = wrapIndex(activeIndex + offset)
              const frame = frames[index]
              const active = offset === 0
              return (
                <div key={offset} className="photography-still-card" data-current={active || undefined}>
                  <button
                    type="button"
                    aria-label={active ? PHOTO_UI.enlarge(frame.title) : PHOTO_UI.show(index + 1, total, frame.title)}
                    aria-pressed={mobile ? undefined : focusedIndex === index}
                    aria-haspopup={mobile ? 'dialog' : undefined}
                    onClick={() => mobile ? setPhotoIndex(index) : toggleStillFocus(index)}
                  >
                    {photoStatuses[index] === 'error' ? (
                      <span className="photography-still-placeholder block" aria-hidden="true" />
                    ) : (
                      <img
                        key={frame.id}
                        src={frame.src}
                        alt={frame.alt}
                        loading={active ? 'eager' : 'lazy'}
                        onLoad={() => updatePhotoStatus(index, 'ready')}
                        onError={({ currentTarget }) => {
                          if (frame.previewSrc && currentTarget.getAttribute('src') !== frame.previewSrc) {
                            currentTarget.src = frame.previewSrc
                          } else {
                            updatePhotoStatus(index, 'error')
                          }
                        }}
                      />
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <Suspense fallback={null}>
            <FlexCarousel
              items={frames}
              ariaLabel={PHOTO_UI.gallery}
              preset="liquid"
              intro="rise"
              gap={12}
              cardHeight={0.5}
              squeeze={0.32}
              liquid={0.58}
              bend={0.52}
              reach={0.58}
              lensWidth={0.67}
              lensHeight={1.1}
              dispersion={0.55}
              fit="natural"
              focusOnClick
              captureWheel={false}
              captions={false}
              onChange={setActiveIndex}
              onFocusChange={setFocusedIndex}
              onImageStatus={updatePhotoStatus}
              onUnavailable={() => setWebglUnavailable(true)}
            />
          </Suspense>
        ))}
        <p role="status" className="pointer-events-none absolute inset-x-0 bottom-3 z-10 px-4 text-center text-xs text-[#F4F4F0]/75">
          {nearViewport && !photoStatuses[activeIndex] && PHOTO_UI.loading}
        </p>
      </div>

      <div className="photography-carousel-caption">
        <div className="photography-photo-description" aria-live="polite" aria-atomic="true">
          <p className="text-[0.9375rem] font-semibold leading-snug">{current.title}</p>
          <p className="tabular-nums-mono mt-1 text-xs text-[#F4F4F0]/75">{current.location}</p>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#F4F4F0]/85">{current.caption}</p>
          <p className="sr-only">Photo {activeIndex + 1} of {total}. {current.alt}</p>
          {photoStatuses[activeIndex] === 'error' && <p className="mt-2 text-xs">{PHOTO_UI.error}</p>}
        </div>
        <div className="photography-carousel-controls mt-2 flex items-center justify-center gap-4">
          {mobile && total > 1 && (
            <button type="button" aria-label="Previous photo" className="photo-lightbox-control pointer-events-auto" onClick={() => step(-1)}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
          )}
          <p aria-hidden="true" className="photography-carousel-count tabular-nums-mono inline-flex items-center gap-1 text-xs text-[#F4F4F0]/65">
            <CarouselDigits value={activeIndex + 1} />
            <span>/ {formatNumber(total)}</span>
          </p>
          {mobile && total > 1 && (
            <button type="button" aria-label="Next photo" className="photo-lightbox-control pointer-events-auto" onClick={() => step(1)}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
        {/* Reserve the lightbox action's height before the gallery mounts. */}
        <div className="min-h-12">
          {nearViewport && (
            <button
              type="button"
              className="pointer-events-auto mt-1 min-h-11 cursor-pointer px-2 text-xs text-[#F4F4F0]/80 underline underline-offset-4 hover:text-[#F4F4F0] max-md:w-28"
              aria-label={`Enlarge photo, ${frames[selectedIndex].title}`}
              aria-haspopup="dialog"
              onClick={() => setPhotoIndex(selectedIndex)}
            >
              Enlarge photo
            </button>
          )}
        </div>
      </div>

      {photoIndex !== null && (
        <PhotoLightbox
          photos={frames}
          index={photoIndex}
          onChange={setPhotoIndex}
          onClose={() => setPhotoIndex(null)}
        />
      )}
    </div>
  )
}

export function PhotographySection() {
  return (
    <section
      id="frames"
      tabIndex={-1}
      aria-labelledby="frames-heading"
      className="relative overflow-clip bg-[#090A0C] py-24 text-[#F4F4F0] sm:py-32"
    >
      <SwissGridGuides variant="dark" />

      <div className="swiss-frame swiss-grid relative gap-y-6">
        <p className="tabular-nums-mono col-span-4 text-xs text-[#F4F4F0]/65 lg:col-span-3">
          {CHAPTERS.frames.number} / {CHAPTERS.frames.label}
        </p>
        <div className="col-span-4 lg:col-span-8 lg:col-start-5">
          <h2 id="frames-heading" className="display-section">
            <VerticalCutReveal splitBy="words" staggerDuration={0.065} triggerOnView>
              {SECTION_COPY.frames.heading}
            </VerticalCutReveal>
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#F4F4F0]/75 sm:text-lg">
            {SECTION_COPY.frames.intro}
          </p>
        </div>
      </div>

      {total > 0 ? (
        <PhotographyCarousel />
      ) : (
        <p className="swiss-frame relative mt-9 text-sm text-[#F4F4F0]/75">No photos to show yet.</p>
      )}
    </section>
  )
}
