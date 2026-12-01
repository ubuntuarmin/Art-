'use client'
import { motion, useReducedMotion } from 'framer-motion'

interface SplitTextRevealProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  delay?: number
  stagger?: number
  /** Animate on mount (hero) instead of when scrolled into view */
  onMount?: boolean
}

/**
 * React Bits-style split-text reveal: words rise in with a stagger.
 * Built on framer-motion; words stay visible with reduced motion.
 */
export default function SplitTextReveal({
  children,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.07,
  onMount = false,
}: SplitTextRevealProps) {
  const reduce = useReducedMotion()
  const words = children.split(/\s+/).filter(Boolean)

  const MotionTag = motion[as] as typeof motion.h2

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(onMount
        ? { animate: 'show' }
        : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } })}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      <span className="sr-only">{children}</span>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: '110%' },
              show: {
                y: '0%',
                transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
