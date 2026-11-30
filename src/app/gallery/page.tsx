'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import Icon from '@/components/Icon'

/**
 * The 24 real works from the legacy gallery.html, in its exact display
 * order. (The previous Next gallery replaced these with CSS-gradient
 * placeholders and invented titles — the legacy gallery has no titles,
 * so none are shown.)
 */
const GALLERY_IMAGES = [
  '5.2.webp',
  '5.3.webp',
  '5.4.webp',
  '5.5.webp',
  '5.6.webp',
  '5.7.webp',
  '5.8.webp',
  '5.9.webp',
  '5.10.webp',
  'g1-768x497.jpg.webp',
  'g2.jpg.webp',
  'g3-480x695.jpg.webp',
  'g4.jpg.webp',
  'g7.jpg.webp',
  'g8-768x956.jpg.webp',
  'g9.webp',
  'IMG_8147.webp',
  'img-2-min-1.webp',
  'img-3-min.jpg.webp',
  'img-4-min.jpg.webp',
  'img-5-min.jpg.webp',
  'new1.webp',
  'new2.webp',
  'new3.webp',
].map((file, i, all) => ({
  src: `/images/gallery/${file}`,
  alt: `Original oil painting by Farnaz Amin, artwork ${i + 1} of ${all.length} in the Beyond the Canvas gallery, Katy TX`,
}))

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
      )
    },
    [],
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, step])

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative bg-charcoal text-cream overflow-hidden">
        <div className="wrap px-6 pt-36 pb-16 sm:pt-44 lg:pt-48 text-center">
          <ScrollReveal direction="none">
            <p className="eyebrow text-gold justify-center">Portfolio &amp; Gallery</p>
          </ScrollReveal>
          <SplitTextReveal
            as="h1"
            onMount
            delay={0.1}
            className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05] mt-6"
          >
            Oil Paintings
          </SplitTextReveal>
          <ScrollReveal delay={0.3}>
            <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mt-6 max-w-2xl mx-auto">
              A beautiful collection of original oil paintings by Farnaz Amin. Every piece
              reflects her unique mastery of light, color, and emotion.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.45}>
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto mt-12">
              {[
                { src: '/images/gallery/g9.webp', alt: 'Original oil painting by Farnaz Amin', tilt: '-rotate-2' },
                { src: '/images/gallery/IMG_8147.webp', alt: 'Oil painting from the Beyond the Canvas gallery', tilt: 'rotate-1' },
                { src: '/images/gallery/5.5.webp', alt: 'Student artwork at Beyond the Canvas Art Studio', tilt: 'rotate-2' },
              ].map((photo) => (
                <div
                  key={photo.src}
                  className={`frame-mat ${photo.tilt} hover:rotate-0 transition-transform duration-500`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[0.5rem]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 33vw, 240px"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= MASONRY ================= */}
      <section className="section-pad bg-cream !pt-12">
        <div className="wrap">
          <div className="columns-2 md:columns-3 gap-5 [column-fill:_balance]">
            {GALLERY_IMAGES.map((img, i) => (
              <ScrollReveal key={img.src} className="mb-5 break-inside-avoid">
                <button
                  onClick={() => setLightbox(i)}
                  className="group relative block w-full rounded-2xl overflow-hidden shadow-lift focus:outline-none focus-visible:ring-4 focus-visible:ring-terra"
                  aria-label={`View artwork ${i + 1} of ${GALLERY_IMAGES.length} full size`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={1000}
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="w-full h-auto object-cover"
                    loading={i < 6 ? 'eager' : 'lazy'}
                  />
                  <span className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-500 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-cream text-charcoal flex items-center justify-center shadow-lift opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <Icon name="lucide:expand" size={20} />
                    </span>
                  </span>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMMISSION CTA ================= */}
      <section className="section-pad bg-charcoal text-cream !py-16">
        <div className="wrap max-w-3xl text-center">
          <ScrollReveal>
            <span className="w-14 h-14 rounded-full bg-terra/20 text-gold inline-flex items-center justify-center">
              <Icon name="lucide:frame" size={26} />
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-6">
              Enquire About Ordering Artwork
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mt-5">
              Interested in buying an original piece or commissioning custom oil painting
              artwork? Enquire about ordering or purchasing today to bring a unique touch
              of creativity into your home.
            </p>
            <Link href="/contact" className="btn-terra mt-9">
              Inquire About Artwork
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= LIGHTBOX ================= */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Artwork viewer"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close viewer"
              className="absolute top-5 right-5 w-12 h-12 rounded-full bg-cream/10 text-cream flex items-center justify-center hover:bg-terra transition-colors z-10"
            >
              <Icon name="lucide:x" size={22} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              aria-label="Previous artwork"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/10 text-cream flex items-center justify-center hover:bg-terra transition-colors z-10"
            >
              <Icon name="lucide:chevron-left" size={24} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              aria-label="Next artwork"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/10 text-cream flex items-center justify-center hover:bg-terra transition-colors z-10"
            >
              <Icon name="lucide:chevron-right" size={24} />
            </button>
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_IMAGES[lightbox].src}
                alt={GALLERY_IMAGES[lightbox].alt}
                width={1200}
                height={1500}
                className="max-h-[82vh] w-auto rounded-2xl shadow-frame object-contain"
              />
              <p className="text-center text-cream/50 mt-4">
                {lightbox + 1} of {GALLERY_IMAGES.length} · Oil painting by Farnaz Amin
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
