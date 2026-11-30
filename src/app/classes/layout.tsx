import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Painting Lessons in Katy, TX | Beyond the Canvas',
  description:
    'Book oil painting, sketching, watercolor, acrylic, resin, and summer camp classes in Katy, TX with expert instruction and flexible scheduling.',
  alternates: {
    canonical: '/classes',
  },
  openGraph: {
    url: '/classes',
    type: 'website',
    title: 'Painting Lessons in Katy, TX | Beyond the Canvas',
    description:
      'Book oil painting, sketching, watercolor, acrylic, resin, and summer camp classes in Katy, TX with expert instruction and flexible scheduling.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
