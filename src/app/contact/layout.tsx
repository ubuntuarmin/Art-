import type { Metadata } from 'next'
import { SOCIAL_IMAGE_PATH } from '@/lib/seo'

const TITLE = 'Art Studio in Katy, TX | Contact Beyond the Canvas'
const DESCRIPTION =
  'Contact Beyond the Canvas Art Studio in Katy, TX to book classes, private events, and painting lessons with Farnaz Amin.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: '/contact',
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 900,
        height: 679,
        alt: 'Beyond the Canvas Art Studio in Katy, TX',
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
