import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery — Beyond the Canvas Art Studio | Farnaz Amin',
  description:
    'Beyond the Canvas Art Studio by Farnaz Amin. Offering expert oil painting, watercolor, and acrylic classes for all ages in a welcoming environment.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    url: '/gallery',
    type: 'website',
    title: 'Gallery — Beyond the Canvas Art Studio | Farnaz Amin',
    description:
      'Beyond the Canvas Art Studio by Farnaz Amin. Offering expert oil painting, watercolor, and acrylic classes for all ages in a welcoming environment.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
