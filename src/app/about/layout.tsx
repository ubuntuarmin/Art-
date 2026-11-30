import type { Metadata } from 'next'

const TITLE = 'Biography — Beyond the Canvas Art Studio | Farnaz Amin'
const DESCRIPTION =
  'Meet Farnaz Amin, founder of Beyond the Canvas Art Studio in Katy, TX. With 25+ years of teaching, she offers oil painting, drawing, resin art, and craft classes for all ages.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: '/about',
    type: 'profile',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/images/Bio/main_farnaz.webp',
        alt: 'Farnaz Amin, founder of Beyond the Canvas Art Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/Bio/main_farnaz.webp'],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
