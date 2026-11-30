'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

export interface StatItem {
  value: number
  suffix: string
  label: string
}

/** NumberFlow-style animated counters (count up when scrolled into view). */
export default function Stats({ items, dark = true }: { items: StatItem[]; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState<number[]>(items.map(() => 0))

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(items.map((i) => i.value))
      return
    }
    const start = performance.now()
    const duration = 1400
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      setDisplay(items.map((i) => Math.round(i.value * eased)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, items, reduce])

  return (
    <div
      ref={ref}
      className={`grid grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden ${
        dark ? 'bg-cream/10' : 'bg-charcoal/10'
      }`}
    >
      {items.map((item, i) => (
        <div
          key={item.label}
          className={`px-6 py-8 text-center ${dark ? 'bg-charcoal' : 'bg-white'}`}
        >
          <p
            className={`font-serif tabular-nums text-4xl sm:text-5xl font-semibold ${
              dark ? 'text-gold' : 'text-terra'
            }`}
          >
            {display[i]}
            {item.suffix}
          </p>
          <p className={`mt-2 text-sm sm:text-base ${dark ? 'text-cream/60' : 'text-charcoal/60'}`}>
            {item.label}
          </p>
        </div>
      ))}
    </div>
  )
}
