'use client'
import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Gentle scroll-linked drift for framed photos (Round 4): the element
 * travels a few px against the scroll while it crosses the viewport,
 * the honest, asset-free version of the layered parallax on
 * b-egg.farm. Vertical only, small amplitude, and static for visitors
 * who prefer reduced motion.
 */
export default function Parallax({
  children,
  className = '',
  amount = 18,
}: {
  children: ReactNode
  className?: string
  amount?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount])

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}
