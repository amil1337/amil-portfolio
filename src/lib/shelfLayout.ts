import type { Book } from '@/data/books'
import { bookAppearance, bookThickness } from '@/lib/bookAppearance'

const COVER_RATIO = 0.72
const MIN_SPINE_ANGLE = 65 * Math.PI / 180
// Keep the volumes that can enter or leave during a multi-book move mounted.
const TRANSITION_BUFFER = 5

export const clampBookIndex = (index: number, count: number) => Math.max(0, Math.min(index, count - 1))

export function shelfSpineRatio(book: Book) {
  const ratio = book.spineImage ? book.spineAspectRatio : undefined
  const depth = ratio && Number.isFinite(ratio) && ratio > 0
    ? ratio * bookAppearance(book).height
    : bookThickness(book.pages) / 336
  return Math.max(0.035, Math.min(0.27, depth))
}

function restingShelf(width: number, height: number, active: number, ratios: readonly number[]) {
  const count = ratios.length
  const availablePairs = count < 2 ? 0 : Math.max(1, Math.floor((count - 1) / 2))
  const pairs = Math.min(availablePairs, width >= 820 ? 4 : width >= 570 ? 3 : width >= 480 ? 2 : 1)
  const minGap = width < 480 ? 6 : 10
  const preferredGap = Math.max(minGap, Math.min(18, width * 0.024))
  const widest = ratios.reduce((maximum, ratio) => Math.max(maximum, ratio), 0)
  const artHeight = Math.max(1, Math.min(
    height - 10,
    (width - 2 * pairs * minGap) / (COVER_RATIO + 2 * pairs * widest),
  ))
  const coverWidth = artHeight * COVER_RATIO
  const depths = ratios.map((ratio) => ratio * artHeight)
  const center = { slot: active, center: width / 2, width: coverWidth, angle: 0, openness: 1, buffer: false }

  const arrangeSide = (direction: -1 | 1) => {
    const remaining = direction < 0 ? active : count - 1 - active
    const slots = Array.from({ length: Math.min(remaining, pairs + TRANSITION_BUFFER) }, (_, offset) =>
      active + direction * (offset + 1))
    const sideDepths = slots.map((slot) => depths[slot])
    let gap = preferredGap
    let rotation = Math.PI / 2

    if (remaining >= pairs) {
      const totalDepth = sideDepths.slice(0, pairs).reduce((sum, depth) => sum + depth, 0)
      const sideWidth = (width - coverWidth) / 2
      const frontSpan = pairs * coverWidth
      // A shallow turn lets a full row meet the frame without stretching the spines.
      const maxSpan = frontSpan * Math.cos(MIN_SPINE_ANGLE) + totalDepth * Math.sin(MIN_SPINE_ANGLE)
      const tightGap = Math.min(preferredGap, (sideWidth - totalDepth) / pairs)
      gap = Math.max(tightGap, (sideWidth - maxSpan) / pairs)
      const projectedSpan = sideWidth - pairs * gap
      rotation = Math.atan2(totalDepth, frontSpan) +
        Math.acos(Math.min(1, projectedSpan / Math.hypot(frontSpan, totalDepth)))
    }

    const angle = rotation * 180 / Math.PI
    const projectedCover = coverWidth * Math.cos(rotation)
    const spineScale = Math.sin(rotation)

    let edge = coverWidth / 2
    return slots.map((slot, offset) => {
      const footprint = projectedCover + sideDepths[offset] * spineScale
      const buffer = offset >= pairs
      edge += buffer ? Math.max(gap, 9) : gap
      const center = width / 2 + direction * (edge + footprint / 2)
      edge += footprint
      return { slot, center, width: footprint + gap, angle, openness: 0, buffer }
    })
  }

  const slots = pairs > 0
    ? [...arrangeSide(-1).reverse(), center, ...arrangeSide(1)]
    : count === 1 ? [center] : []

  return { artHeight, coverWidth, depths, slots }
}


export function createShelfLayout(width: number, height: number, ratios: readonly number[]) {
  const stops = Array.from({ length: Math.max(1, ratios.length) }, (_, index) =>
    restingShelf(width, height, index, ratios))
  const transitions = stops.slice(0, -1).map((start, index) => {
    const first = new Map(start.slots.map((slot) => [slot.slot, slot]))
    const last = new Map(stops[index + 1].slots.map((slot) => [slot.slot, slot]))
    const slots = [...new Set([...first.keys(), ...last.keys()])].sort((a, b) => a - b)
    return slots.map((slot) => {
      const from = first.get(slot) ?? last.get(slot)!
      const to = last.get(slot) ?? from
      return { from, to, early: first.get(slot) ?? to }
    })
  })

  return (position: number) => {
    const index = clampBookIndex(position, ratios.length)
    const before = Math.floor(index)
    const progress = index - before
    const start = stops[before]
    if (progress === 0) return start

    const mix = (from: number, to: number, amount = progress) => from + (to - from) * amount
    const turn = progress * progress * (3 - 2 * progress)
    return {
      ...start,
      slots: transitions[before].map(({ from, to, early }) => ({
        ...(progress < 0.5 ? early : to),
        center: mix(from.center, to.center),
        width: mix(from.width, to.width),
        angle: mix(from.angle, to.angle, turn),
        openness: mix(from.openness, to.openness, turn),
      })),
    }
  }
}
