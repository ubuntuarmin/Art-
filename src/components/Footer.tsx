import Link from 'next/link'
import Image from 'next/image'
import Icon from '@/components/Icon'
import { STUDIO } from '@/lib/site'
import { PROGRAMS } from '@/lib/classes'

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/classes', label: 'Classes & Workshops' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'Biography' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link href="/" aria-label="Beyond the Canvas Art Studio — home" className="inline-flex">
            <span className="flex items-center rounded-2xl bg-white px-3 py-2">
              <Image
                src="/images/byond--140x89.webp"
                alt="Beyond the Canvas — Art Studio & Gallery"
                width={140}
                height={89}
                className="h-11 w-auto"
              />
            </span>
          </Link>
          <p className="text-gold text-sm font-medium mt-3">Art Studio by Farnaz Amin</p>
          <p className="text-cream/50 leading-relaxed mt-4">
            A creative space for all ages to explore and grow through art, in the heart of
            Katy, Texas.
          </p>
          <Image
            src="/art/brand/signature.svg"
            alt="Signature of Farnaz Amin"
            width={2575}
            height={566}
            className="w-[220px] max-w-full h-auto mt-6"
          />
          <div className="flex gap-3 mt-6">
            {STUDIO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${STUDIO.name} on ${s.label}`}
                className="w-11 h-11 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-terra-dark hover:border-terra-dark hover:text-white transition-colors duration-300"
              >
                <Icon name={s.icon} size={19} />
              </a>
            ))}
            <a
              href={STUDIO.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Review us on Google"
              className="w-11 h-11 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-terra-dark hover:border-terra-dark hover:text-white transition-colors duration-300"
            >
              <Icon name="tabler:brand-google" size={19} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <h3 className="text-gold font-semibold text-base mb-5">
            Explore
          </h3>
          <ul className="space-y-3">
            {QUICK_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-cream/70 hover:text-cream transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Classes */}
        <div>
          <h3 className="text-gold font-semibold text-base mb-5">
            Classes in Katy, TX
          </h3>
          <ul className="space-y-3">
            {PROGRAMS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="text-cream/70 hover:text-cream transition-colors"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-gold font-semibold text-base mb-5">
            Visit the Studio
          </h3>
          <address className="not-italic space-y-4 text-cream/70">
            <p className="flex gap-3">
              <Icon name="lucide:map-pin" size={19} className="text-terra shrink-0 mt-0.5" />
              <span>
                {STUDIO.addressLines[0]}
                <br />
                {STUDIO.addressLines[1]}
              </span>
            </p>
            <p className="flex gap-3">
              <Icon name="lucide:phone" size={19} className="text-terra shrink-0 mt-0.5" />
              <a href={STUDIO.phoneHref} className="hover:text-cream transition-colors">
                {STUDIO.phoneDisplay}
              </a>
            </p>
            <p className="flex gap-3">
              <Icon name="lucide:mail" size={19} className="text-terra shrink-0 mt-0.5" />
              <a href={STUDIO.emailHref} className="hover:text-cream transition-colors">
                {STUDIO.email}
              </a>
            </p>
            <div className="flex gap-3 pt-3 border-t border-cream/10">
              <Icon name="lucide:clock" size={19} className="text-terra shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p>Mon – Fri: 10 AM – 2 PM, 4 – 8 PM</p>
                <p>Saturday: 10 AM – 4 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm text-cream/50">
            © {new Date().getFullYear()} Beyond the Canvas Art Studio — Farnaz Amin. All
            rights reserved.
          </span>
          <p className="text-lg text-cream/70 text-center md:text-right">
            Designed and developed by{' '}
            <span className="font-semibold text-[#D97B45]">A&amp;R Web Studio</span>
            <span className="mx-2.5 text-cream/30" aria-hidden="true">
              ·
            </span>
            <a
              href="tel:+13468764145"
              className="font-semibold text-[#D97B45] whitespace-nowrap underline decoration-[#D97B45]/40 underline-offset-4 hover:text-cream hover:decoration-cream/40 transition-colors"
            >
              +1 346 876 4145
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
