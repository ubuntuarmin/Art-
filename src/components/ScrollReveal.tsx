import type { ReactNode } from 'react'

/**
 * Formerly animated every section in on scroll. The Charles Unslop motion
 * pass deletes that: motion that runs on every section explains nothing,
 * and its sideways offsets caused horizontal overflow on mobile. This is
 * now a plain wrapper so page code keeps its structure; the only entrance
 * motion on the site is the hero headline.
 */
export default function ScrollReveal({
  children,
  className = '',
}: {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  className?: string
  once?: boolean
}) {
  return <div className={className}>{children}</div>
}
