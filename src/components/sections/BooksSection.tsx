import { lazy, Suspense, useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { VerticalCutReveal } from '@/components/motion/VerticalCutReveal'
import { SwissGridGuides } from '@/components/ui/SwissGridGuides'
import { BOOKS } from '@/data/books'
import { CHAPTERS, SECTION_COPY } from '@/data/site'
import '@/components/ui/book-carousel.css'

const BookCarousel = lazy(() => import('@/components/ui/cue-3d-book-carousel-reading-mode'))

type BooksSectionProps = {
  scrollToPosition: (top: number) => void
}

export function BooksSection({ scrollToPosition }: BooksSectionProps) {
  const { books } = CHAPTERS
  const copy = SECTION_COPY.books
  const shelf = useRef<HTMLDivElement>(null)
  const nearViewport = useInView(shelf, { once: true, margin: '500px 0px' })
  const bookCount = BOOKS.length

  return (
    <section id={books.id} tabIndex={-1} aria-labelledby="books-heading" className="books-section relative py-20 sm:py-28">
      <SwissGridGuides />
      <div className="swiss-frame swiss-grid relative gap-y-6">
        <p className="tabular-nums-mono col-span-4 text-xs text-ink-secondary lg:col-span-3">
          {books.number} / {books.label}
        </p>
        <div className="col-span-4 lg:col-span-8 lg:col-start-5">
          <h2 id="books-heading" className="display-section">
            <VerticalCutReveal splitBy="words" staggerDuration={0.06} triggerOnView>{copy.heading}</VerticalCutReveal>
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-secondary sm:text-lg">{copy.intro}</p>
        </div>
        {bookCount > 0 ? (
          <div ref={shelf} className="book-shelf-reserved col-span-full mt-2 sm:mt-6"
            style={{ '--shelf-scroll-steps': bookCount - 1 } as CSSProperties}>
            {nearViewport && (
              <Suspense fallback={null}>
                <BookCarousel books={BOOKS} scrollToPosition={scrollToPosition} />
              </Suspense>
            )}
          </div>
        ) : (
          <p className="book-shelf-empty col-span-full mt-4 sm:mt-10">The shelf is empty for now.</p>
        )}
      </div>
    </section>
  )
}
