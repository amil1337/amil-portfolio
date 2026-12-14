import { cn } from '@/lib/utils'

interface SwissGridGuidesProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function SwissGridGuides({
  variant = 'light',
  className,
}: SwissGridGuidesProps) {
  const lineClass =
    variant === 'dark' ? 'swiss-grid-line-dark' : 'swiss-grid-line'

  return (
    <div aria-hidden="true" className={cn('swiss-grid-guides', className)}>
      <div className="swiss-frame swiss-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className={cn(
              lineClass,
              i >= 4 && 'hidden lg:block',
            )}
          />
        ))}
      </div>
    </div>
  )
}
