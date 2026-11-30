'use client'
import { Icon as IconifyIcon, addCollection } from '@iconify/react'
import type { IconifyJSON } from '@iconify/react'
import lucideData from '@iconify-json/lucide/icons.json'
import tablerData from '@iconify-json/tabler/icons.json'

// Bundle the icon data with the app instead of fetching it from the
// Iconify CDN at runtime (school / shared-hosting networks can block it,
// and offline data keeps icons instant). Same approach as 7 Grades.
let registered = false
if (!registered) {
  addCollection(lucideData as unknown as IconifyJSON)
  addCollection(tablerData as unknown as IconifyJSON)
  registered = true
}

interface IconProps {
  name: string
  size?: number
  className?: string
  ariaLabel?: string
}

export default function Icon({ name, size = 22, className = '', ariaLabel }: IconProps) {
  return (
    <IconifyIcon
      icon={name}
      width={size}
      height={size}
      className={className}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      aria-hidden={ariaLabel ? undefined : true}
    />
  )
}
