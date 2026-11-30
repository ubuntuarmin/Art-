import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Art Studio in Katy, TX | Contact Beyond the Canvas',
  description:
    'Contact Beyond the Canvas Art Studio in Katy, TX to book classes, private events, and painting lessons with Farnaz Amin.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: '/contact',
    type: 'website',
    title: 'Art Studio in Katy, TX | Contact Beyond the Canvas',
    description:
      'Contact Beyond the Canvas Art Studio in Katy, TX to book classes, private events, and painting lessons with Farnaz Amin.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
