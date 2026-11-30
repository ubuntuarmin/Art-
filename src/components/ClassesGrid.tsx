'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Chip } from '@heroui/react'
import ProgramCard from '@/components/ProgramCard'
import { CLASS_CATEGORIES, PROGRAMS } from '@/lib/classes'

/** Filterable program grid (the legacy classes page had the same filter). */
export default function ClassesGrid() {
  const [filter, setFilter] = useState<string>('all')
  const visible = PROGRAMS.filter((p) => filter === 'all' || p.category === filter)

  return (
    <div>
      <div
        className="flex gap-2.5 overflow-x-auto pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap"
        role="tablist"
        aria-label="Filter classes by category"
      >
        {CLASS_CATEGORIES.map((cat) => {
          const selected = filter === cat.id
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(cat.id)}
              className="shrink-0"
            >
              <Chip
                size="lg"
                className={`cursor-pointer whitespace-nowrap transition-colors ${
                  selected
                    ? 'bg-terra-dark text-white'
                    : 'bg-white text-charcoal/70 hover:bg-terra/10'
                }`}
              >
                <Chip.Label className="font-semibold px-1">{cat.label}</Chip.Label>
              </Chip>
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-9">
        <AnimatePresence mode="popLayout">
          {visible.map((program) => (
            <motion.div
              key={program.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
