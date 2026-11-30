import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Biography — Beyond the Canvas Art Studio | Farnaz Amin',
  description:
    'Beyond the Canvas Art Studio by Farnaz Amin. Offering expert oil painting, watercolor, and acrylic classes for all ages in a welcoming environment.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: '/about',
    type: 'profile',
    title: 'Biography — Beyond the Canvas Art Studio | Farnaz Amin',
    description:
      'Beyond the Canvas Art Studio by Farnaz Amin. Offering expert oil painting, watercolor, and acrylic classes for all ages in a welcoming environment.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
