import type { Metadata } from 'next'

const TITLE = 'Gallery — Beyond the Canvas Art Studio | Farnaz Amin'
const DESCRIPTION =
  'View original oil paintings by Farnaz Amin at Beyond the Canvas Art Studio & Gallery in Katy, TX. Browse the gallery and enquire about commissions and artwork for sale.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    url: '/gallery',
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/images/gallery/g8-768x956.jpg.webp',
        alt: 'Oil painting by Farnaz Amin at Beyond the Canvas Art Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/gallery/g8-768x956.jpg.webp'],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
