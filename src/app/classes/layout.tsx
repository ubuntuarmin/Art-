import type { Metadata } from 'next'
import { SOCIAL_IMAGE_PATH } from '@/lib/seo'

const TITLE = 'Painting Lessons in Katy, TX | Beyond the Canvas'
const DESCRIPTION =
  'Book oil painting, sketching, watercolor, acrylic, resin, and summer camp classes in Katy, TX with expert instruction and flexible scheduling.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/classes',
  },
  openGraph: {
    url: '/classes',
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 900,
        height: 679,
        alt: 'Art classes at Beyond the Canvas Art Studio in Katy, TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE_PATH],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
