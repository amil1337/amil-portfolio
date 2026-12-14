import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { motion, useInView, useReducedMotion, type Transition } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * Adapted from 21st.dev / Fancy Components — Vertical Cut Reveal by Daniel Petho
 * Source: https://21st.dev/@danielpetho/components/vertical-cut-reveal
 * Enhanced with viewport triggering and reduced-motion accessibility support.
 */

interface VerticalCutRevealProps {
  children: string
  reverse?: boolean
  transition?: Transition
  splitBy?: 'words' | 'characters' | 'lines'
  staggerDuration?: number
  staggerFrom?: 'first' | 'last' | 'center'
  containerClassName?: string
  wordLevelClassName?: string
  elementLevelClassName?: string
  autoStart?: boolean
  triggerOnView?: boolean
  delay?: number
}

export interface VerticalCutRevealRef {
  startAnimation: () => void
  reset: () => void
}

interface WordObject {
  characters: string[]
  needsSpace: boolean
}

const DEFAULT_TRANSITION: Transition = {
  duration: 0.72,
  ease: [0.22, 1, 0.36, 1],
}

export const VerticalCutReveal = forwardRef<
  VerticalCutRevealRef,
  VerticalCutRevealProps
>(
  (
    {
      children,
      reverse = false,
      transition = DEFAULT_TRANSITION,
      splitBy = 'words',
      staggerDuration = 0.06,
      staggerFrom = 'first',
      containerClassName,
      wordLevelClassName,
      elementLevelClassName,
      autoStart = true,
      triggerOnView = false,
      delay = 0,
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLSpanElement>(null)
    const shouldReduceMotion = useReducedMotion()
    const inView = useInView(containerRef, { once: true, amount: 0.25 })
    const [isAnimating, setIsAnimating] = useState(
      Boolean(shouldReduceMotion) || (!triggerOnView && autoStart),
    )

    const splitIntoCharacters = (input: string): string[] => {
      if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
        const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
        return Array.from(segmenter.segment(input), ({ segment }) => segment)
      }
      return Array.from(input)
    }

    const elements = useMemo<WordObject[]>(() => {
      if (splitBy === 'characters') {
        const words = children.split(' ')
        return words.map((word, i) => ({
          characters: splitIntoCharacters(word),
          needsSpace: i !== words.length - 1,
        }))
      }
      if (splitBy === 'lines') {
        const lines = children.split('\n')
        return lines.map((line) => ({
          characters: [line],
          needsSpace: false,
        }))
      }
      const words = children.split(' ')
      return words.map((word, i) => ({
        characters: [word],
        needsSpace: i !== words.length - 1,
      }))
    }, [children, splitBy])

    const totalUnits = useMemo(
      () => elements.reduce((sum, word) => sum + word.characters.length, 0),
      [elements],
    )

    const getStaggerDelay = useCallback(
      (index: number) => {
        if (shouldReduceMotion) return 0
        if (staggerFrom === 'last') return (totalUnits - 1 - index) * staggerDuration
        if (staggerFrom === 'center') {
          const center = Math.floor(totalUnits / 2)
          return Math.abs(center - index) * staggerDuration
        }
        return index * staggerDuration
      },
      [shouldReduceMotion, staggerFrom, staggerDuration, totalUnits],
    )

    useImperativeHandle(ref, () => ({
      startAnimation: () => setIsAnimating(true),
      reset: () => setIsAnimating(false),
    }))

    useEffect(() => {
      if (shouldReduceMotion) {
        setIsAnimating(true)
        return
      }
      if (triggerOnView) {
        if (inView) setIsAnimating(true)
      } else if (autoStart) {
        setIsAnimating(true)
      }
    }, [autoStart, inView, shouldReduceMotion, triggerOnView])

    const hiddenTransform = reverse ? 'translateY(-110%)' : 'translateY(110%)'

    if (shouldReduceMotion) {
      return (
        <span
          ref={triggerOnView ? containerRef : undefined}
          className={cn(
            'inline-flex flex-wrap',
            splitBy === 'lines' && 'flex-col',
            containerClassName,
          )}
        >
          {children}
        </span>
      )
    }

    return (
      <span
        ref={triggerOnView ? containerRef : undefined}
        className={cn(
          'inline-flex flex-wrap',
          splitBy === 'lines' && 'flex-col',
          containerClassName,
        )}
      >
        <span className="sr-only">{children}</span>
        {elements.map((wordObj, wordIndex, array) => {
          const previousCount = array
            .slice(0, wordIndex)
            .reduce((sum, word) => sum + word.characters.length, 0)

          return (
            <span
              key={wordIndex}
              aria-hidden="true"
              className={cn(
                'inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em]',
                wordLevelClassName,
              )}
            >
              {wordObj.characters.map((unit, unitIndex) => {
                const index = previousCount + unitIndex
                return (
                  <span
                    key={unitIndex}
                    className={cn('relative inline-block', elementLevelClassName)}
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ transform: hiddenTransform, opacity: 0.001 }}
                      animate={
                        isAnimating
                          ? { transform: 'translateY(0%)', opacity: 1 }
                          : { transform: hiddenTransform, opacity: 0.001 }
                      }
                      transition={{
                        ...transition,
                        delay: delay + getStaggerDelay(index),
                      }}
                    >
                      {unit}
                    </motion.span>
                  </span>
                )
              })}
              {wordObj.needsSpace && <span>&nbsp;</span>}
            </span>
          )
        })}
      </span>
    )
  },
)

VerticalCutReveal.displayName = 'VerticalCutReveal'
