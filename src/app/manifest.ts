import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import { SITE_NAME, SITE_URL } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Beyond Canvas',
    description:
      'Katy, TX art studio offering painting classes, workshops, camps, private lessons, and creative events for all ages.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#1C1C1C',
    theme_color: '#1C1C1C',
    categories: ['art', 'education', 'lifestyle'],
    icons: [
      {
        src: '/images/byond--140x89.webp',
        sizes: '140x89',
        type: 'image/webp',
      },
    ],
    id: SITE_URL,
  }
}
