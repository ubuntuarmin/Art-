'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

export interface HeroSlide {
  src: string
  alt: string
}

const ADVANCE_MS = 1800

/**
 * The hero slideshow, restoring the legacy homepage's rotating hero.
 * Auto-advances with a soft crossfade, pauses on hover/focus, and never
 * auto-advances for visitors who prefer reduced motion.
 */
export default function HeroSlideshow({ images }: { images: HeroSlide[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion || images.length < 2) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % images.length),
      ADVANCE_MS,
    )
    return () => clearInterval(id)
  }, [paused, reducedMotion, active, images.length])

  const slide = images[active]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-frame bg-paper">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={active === 0}
              loading={active === 0 ? 'eager' : 'lazy'}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex justify-center mt-4" role="group" aria-label="Hero photos">
        {images.map((image, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}: ${image.alt}`}
            aria-current={i === active || undefined}
            className="flex h-8 w-8 items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                i === active
                  ? 'bg-terra w-5'
                  : 'bg-charcoal/25 w-2 hover:bg-charcoal/40'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
