'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '@/components/Icon'
import { STUDIO } from '@/lib/site'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/classes', label: 'Classes' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open ])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      {/* Floating pill nav */}
      <div className="fixed inset-x-0 top-3 sm:top-5 z-50 px-3 sm:px-6 pointer-events-none">
        <motion.header
          initial={{ y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto mx-auto max-w-5xl rounded-full pl-5 pr-2.5 sm:pl-7 sm:pr-3 py-2.5 flex items-center justify-between gap-3 transition-colors duration-500 ${
            scrolled
              ? 'bg-[#1c1c1c]/92 shadow-[0_18px_45px_-15px_rgba(28,28,28,0.55)] backdrop-blur-xl'
              : 'bg-[#1c1c1c]/78 shadow-[0_10px_35px_-15px_rgba(28,28,28,0.45)] backdrop-blur-md'
          }`}
        >
          <Link
            href="/"
            aria-label="Beyond the Canvas Art Studio — home"
            className="flex items-center shrink-0 select-none"
          >
            <span className="flex items-center rounded-full bg-white py-1 pl-2 pr-2.5">
              <Image
                src="/art/brand/byond--140x89.webp"
                alt="Beyond the Canvas — Art Studio & Gallery"
                width={140}
                height={89}
                priority
                className="h-8 sm:h-9 w-auto"
              />
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(pathname, href) ? 'page' : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors duration-200 ${
                  isActive(pathname, href)
                    ? 'text-charcoal'
                    : 'text-cream/75 hover:text-cream'
                }`}
              >
                {isActive(pathname, href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            ))}
            <Link href="/contact" className="btn-terra ml-3 !px-5 !py-2.5 !text-[0.95rem]">
              Book Now
            </Link>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <a
              href={STUDIO.phoneHref}
              aria-label={`Call the studio at ${STUDIO.phoneDisplay}`}
              className="w-11 h-11 rounded-full border border-cream/25 flex items-center justify-center text-cream"
            >
              <Icon name="lucide:phone" size={19} />
            </a>
            <button
              className="w-11 h-11 rounded-full bg-terra text-white flex items-center justify-center"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <Icon name={open ? 'lucide:x' : 'lucide:menu'} size={21} />
            </button>
          </div>
        </motion.header>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-charcoal/70 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              key="drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 top-[5.5rem] z-50 rounded-3xl bg-[#1c1c1c] p-4 shadow-2xl md:hidden"
              aria-label="Mobile"
            >
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium ${
                      isActive(pathname, href)
                        ? 'bg-gold/15 text-gold'
                        : 'text-cream/85 hover:bg-cream/5'
                    }`}
                  >
                    {label}
                    <Icon name="lucide:arrow-up-right" size={18} className="opacity-60" />
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-terra w-full mt-3"
              >
                Book a Class
              </Link>
              <p className="text-center text-cream/50 text-sm mt-4">
                {STUDIO.addressShort} · {STUDIO.phoneDisplay}
              </p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
