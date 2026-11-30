'use client'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * One restrained reveal used everywhere: a short fade with a small rise,
 * identical on every section, played once. No sideways offsets (those
 * caused horizontal overflow on mobile in an earlier version) and no
 * motion at all when the visitor prefers reduced motion.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  className?: string
  once?: boolean
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.65, delay: Math.min(delay, 0.25), ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
