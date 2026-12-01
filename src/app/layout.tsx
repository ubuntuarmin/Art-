import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_PATH,
  absoluteUrl,
} from '@/lib/seo'
import { STUDIO } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Art Classes in Katy, TX | Beyond the Canvas',
    template: '%s',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'art classes Katy TX',
    'painting lessons Katy',
    'oil painting classes',
    'watercolor classes',
    'resin art classes',
    'summer art camp Katy',
    'Farnaz Amin',
    'Beyond the Canvas Art Studio',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/images/byond--140x89.webp', type: 'image/webp' }],
    shortcut: ['/images/byond--140x89.webp'],
    apple: [{ url: '/images/byond--140x89.webp' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'Art Classes in Katy, TX | Beyond the Canvas',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 900,
        height: 679,
        alt: 'Artwork from Beyond the Canvas Art Studio in Katy, TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art Classes in Katy, TX | Beyond the Canvas',
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE_PATH],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1C1C1C',
}

/* Real studio data from the live site (the previous draft shipped a
   fabricated Los Angeles address and phone number in this schema). */
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['ArtSchool', 'ArtGallery', 'LocalBusiness'],
  '@id': `${SITE_URL}/#studio`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  image: absoluteUrl(SOCIAL_IMAGE_PATH),
  logo: absoluteUrl('/images/byond--140x89.webp'),
  telephone: '+1-832-287-4323',
  email: STUDIO.email,
  founder: {
    '@type': 'Person',
    name: 'Farnaz Amin',
    jobTitle: 'Founder & Head Art Instructor',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '25031 Westheimer Pkwy Ste 920',
    addressLocality: 'Katy',
    addressRegion: 'TX',
    postalCode: '77494',
    addressCountry: 'US',
  },
  // Coordinates taken from the studio's own Google Maps embed (src/lib/site.ts)
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 29.744859575075896,
    longitude: -95.79674142283804,
  },
  hasMap: STUDIO.mapsUrl,
  areaServed: { '@type': 'City', name: 'Katy' },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '14:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '16:00',
    },
  ],
  sameAs: STUDIO.socials.map((s) => s.href),
}

const GA_MEASUREMENT_ID = 'G-CXKT6454VW'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="https://fonts.gstatic.com/s/playfairdisplay/v40/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgA.woff2" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
