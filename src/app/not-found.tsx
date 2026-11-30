import Link from 'next/link'
import Icon from '@/components/Icon'
import { STUDIO } from '@/lib/site'

export default function NotFound() {
  return (
    <section className="bg-charcoal text-cream">
      <div className="wrap px-6 pt-44 pb-28 text-center">
        <h1 className="font-serif text-5xl sm:text-6xl font-semibold">
          This canvas is blank
        </h1>
        <p className="text-cream/70 text-lg leading-relaxed mt-5 max-w-xl mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Explore our classes, browse
          the gallery, or contact the studio at {STUDIO.addressShort}.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-9">
          <Link href="/classes" className="btn-terra">
            Browse Classes
          </Link>
          <Link href="/" className="btn-outline-light">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
