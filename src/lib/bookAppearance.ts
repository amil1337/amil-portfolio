import type { Book } from '@/data/books'

type RGB = [number, number, number]

const FALLBACKS: RGB[] = [[65, 76, 64], [59, 74, 89], [116, 66, 55], [119, 106, 83]]
const STYLES = ['centered', 'ruled', 'imprint'] as const
const palettes = new Map<string, RGB>()

export function bookThickness(pages?: number) {
  const pageCount = pages && Number.isFinite(pages) && pages > 0 ? pages : 256
  return Math.round(Math.max(18, Math.min(56, 12 + pageCount * 0.066)))
}

function hexColor(input?: string): RGB | undefined {
  const match = input?.trim().match(/^#([\da-f]{3}|[\da-f]{6})$/i)
  if (!match) return undefined
  const hex = match[1].length === 3 ? [...match[1]].map((digit) => digit.repeat(2)).join('') : match[1]
  return [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16)) as RGB
}

export function bookAppearance(book: Book, sampled?: RGB) {
  const seed = [...book.id].reduce((sum, character) => (sum * 31 + character.codePointAt(0)!) >>> 0, 0)
  const color = hexColor(book.spineColor) ?? sampled ?? palettes.get(book.cover) ?? FALLBACKS[seed % FALLBACKS.length]
  const linear = color.map((channel) => {
    const value = channel / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722

  return {
    background: `rgb(${color.join(' ')})`,
    text: hexColor(book.spineTextColor) ? book.spineTextColor : luminance > 0.179 ? '#000' : '#fff',
    height: 0.87 + (seed % 14) / 100,
    style: book.spineStyle ?? STYLES[seed % STYLES.length],
  }
}

export function sampleCover(image: HTMLImageElement, url: string): RGB | undefined {
  const cached = palettes.get(url)
  if (cached) return cached

  try {
    const size = 28
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return undefined
    context.drawImage(image, 0, 0, size, size)
    const { data } = context.getImageData(0, 0, size, size)
    const groups = new Map<number, { count: number; sum: RGB }>()
    for (let offset = 0; offset < data.length; offset += 4) {
      if (data[offset + 3] < 192) continue
      const [r, g, b] = [data[offset], data[offset + 1], data[offset + 2]]
      const bucket = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5)
      const group = groups.get(bucket) ?? { count: 0, sum: [0, 0, 0] }
      const x = (offset / 4) % size
      const weight = x < 6 ? 3 : 1
      group.count += weight
      group.sum[0] += r * weight
      group.sum[1] += g * weight
      group.sum[2] += b * weight
      groups.set(bucket, group)
    }
    const dominant = [...groups.values()].sort((a, b) => b.count - a.count)[0]
    if (!dominant) return undefined
    const color = dominant.sum.map((channel) => Math.round(channel / dominant.count)) as RGB
    palettes.set(url, color)
    return color
  } catch {
    // The deterministic palette also works for unreadable or cross-origin covers.
    return undefined
  }
}
