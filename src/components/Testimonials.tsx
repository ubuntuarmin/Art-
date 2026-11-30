'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '@/components/Icon'
import { TESTIMONIALS } from '@/lib/site'

/** Real Google reviews from the legacy homepage, in a draggable carousel. */
export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % TESTIMONIALS.length),
      6500,
    )
    return () => clearInterval(id)
  }, [paused])

  const t = TESTIMONIALS[active]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="max-w-3xl mx-auto text-center"
    >
      <div className="flex justify-center gap-1 mb-6" aria-label="5 star review">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="lucide:star" size={20} className="text-gold fill-gold" />
        ))}
      </div>
      <div className="relative min-h-[13rem] sm:min-h-[11rem]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={active}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60)
                setActive((a) => (a + 1) % TESTIMONIALS.length)
              if (info.offset.x > 60)
                setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-grab active:cursor-grabbing select-none"
          >
            <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-cream/90">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6">
              <p className="text-gold font-semibold text-lg">{t.name}</p>
              <p className="text-cream/50">{t.context} · Google review</p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="flex justify-center items-center gap-3 mt-8">
        <button
          onClick={() => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
          aria-label="Previous review"
          className="w-11 h-11 rounded-full border border-cream/25 text-cream/80 flex items-center justify-center hover:bg-cream hover:text-charcoal transition-colors"
        >
          <Icon name="lucide:arrow-left" size={18} />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setActive(i)}
              aria-label={`Show review by ${item.name}`}
              className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                i === active ? 'bg-gold w-8' : 'bg-cream/30 w-2.5 hover:bg-cream/50'
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => setActive((a) => (a + 1) % TESTIMONIALS.length)}
          aria-label="Next review"
          className="w-11 h-11 rounded-full border border-cream/25 text-cream/80 flex items-center justify-center hover:bg-cream hover:text-charcoal transition-colors"
        >
          <Icon name="lucide:arrow-right" size={18} />
        </button>
      </div>
    </div>
  )
}
