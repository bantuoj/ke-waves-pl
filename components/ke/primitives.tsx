import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ size = 64, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <div
      className={cn('relative shrink-0 overflow-hidden', className)}
      style={{ width: size, height: Math.round(size * 0.87) }}
    >
      <Image
        src="/images/ke-waves-logo.png"
        alt="KE Waves logo"
        fill
        priority={priority}
        sizes={`${size * 2}px`}
        className="scale-[1.9] object-cover"
      />
    </div>
  )
}

export function Marquee({
  items,
  reverse,
  className,
  separator = '✶',
}: {
  items: string[]
  reverse?: boolean
  className?: string
  separator?: string
}) {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          {item}
          <span className="text-[0.6em]">{separator}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn('flex overflow-hidden', className)}>
      <span className="sr-only">{items.join(', ')}</span>
      <div className={cn('flex w-max', reverse ? 'animate-marquee-reverse' : 'animate-marquee')}>
        {row}
        {row}
      </div>
    </div>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em]', className)}>
      <span className="inline-block size-2 rounded-full bg-current" aria-hidden />
      {children}
    </p>
  )
}

export function EqBars({ className, bars = 5 }: { className?: string; bars?: number }) {
  return (
    <span className={cn('inline-flex h-6 items-end gap-1', className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="w-1 origin-bottom animate-eq rounded-sm bg-current"
          style={{ height: '100%', animationDelay: `${i * 0.13}s` }}
        />
      ))}
    </span>
  )
}

export function PlaceholderTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'rounded-sm bg-ink/80 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-paper',
        className,
      )}
    >
      Placeholder photo
    </span>
  )
}
