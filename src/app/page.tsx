import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import HeroSlideshow from '@/components/HeroSlideshow'
import ProgramCard from '@/components/ProgramCard'
import Marquee from '@/components/Marquee'
import Testimonials from '@/components/Testimonials'
import Stats from '@/components/Stats'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import { PROGRAMS } from '@/lib/classes'
import { PHOTO_SLIDE1, PHOTO_SLIDE2, PHOTO_SLIDE3 } from '@/lib/photos'
import { HOME_FAQS, STUDIO } from '@/lib/site'
import { SOCIAL_IMAGE_PATH } from '@/lib/seo'

const HOME_DESCRIPTION =
  'Beyond the Canvas by Farnaz Amin offers affordable oil painting, sketching, acrylic, watercolor, resin art, camps, and self paced lessons.'

export const metadata: Metadata = {
  title: 'Art Classes in Katy, TX | Beyond the Canvas',
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Art Classes in Katy, TX | Beyond the Canvas',
    description: HOME_DESCRIPTION,
    url: '/',
    type: 'website',
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 900,
        height: 679,
        alt: 'Students painting at Beyond the Canvas Art Studio in Katy, TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art Classes in Katy, TX | Beyond the Canvas',
    description: HOME_DESCRIPTION,
    images: [SOCIAL_IMAGE_PATH],
  },
}

/** The legacy homepage hero was a slideshow; these are its photos, in order. */
const HERO_SLIDES = [
  {
    src: '/images/Slideshow/1.1.webp',
    alt: 'A student painting a portrait at Beyond the Canvas Art Studio in Katy, TX',
  },
  {
    src: PHOTO_SLIDE1,
    alt: 'A student painting a still life at an easel at Beyond the Canvas Art Studio',
  },
  {
    src: PHOTO_SLIDE2,
    alt: 'A student painting a portrait at an easel at Beyond the Canvas Art Studio',
  },
  {
    src: PHOTO_SLIDE3,
    alt: 'A student painting a doorway diptych at an easel at Beyond the Canvas Art Studio',
  },
  {
    src: '/images/Slideshow/1.webp',
    alt: 'Farnaz Amin painting roses at Beyond the Canvas Art Studio',
  },
  {
    src: '/images/Slideshow/2.3.webp',
    alt: 'A student painting colorful roses',
  },
  {
    src: '/images/Slideshow/2.4.webp',
    alt: 'Watercolor flowers being painted at the studio',
  },
  {
    src: '/images/Slideshow/3.1.1.webp',
    alt: 'Charcoal cat artwork by a student',
  },
  {
    src: '/images/Slideshow/5.1.webp',
    alt: 'A student painting a seascape at an easel',
  },
]

const STUDIO_STRIP = [
  { src: '/images/gallery/5.2.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.3.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.4.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.5.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.6.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.7.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.8.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.9.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/5.10.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/g1-768x497.jpg.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/g2.jpg.webp', alt: 'Painting from the Beyond the Canvas gallery' },
  { src: '/images/gallery/g4.jpg.webp', alt: 'Painting from the Beyond the Canvas gallery' },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function HomePage() {
  const featured = PROGRAMS.filter((p) => p.category !== 'events').slice(0, 6)
  const events = PROGRAMS.filter((p) => p.category === 'events')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ================= HERO ================= */}
      <section className="bg-cream text-charcoal">
        <div className="wrap px-6 pt-32 pb-14 sm:pt-40 lg:pt-44 lg:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <SplitTextReveal
              as="h1"
              onMount
              delay={0.15}
              className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05]"
            >
              Art Classes in Katy, TX at Beyond the Canvas
            </SplitTextReveal>
            <ScrollReveal delay={0.45}>
              <p className="text-charcoal/70 text-lg sm:text-xl leading-relaxed mt-7 max-w-xl">
                A creative space for all ages to explore and grow through art. We warmly
                welcome students of every skill level, from first-time beginners to
                experienced creatives deepening their craft.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <div className="flex flex-wrap gap-4 mt-9">
                <Link href="/classes" className="btn-terra">
                  Browse Classes
                </Link>
                <Link href="/gallery" className="btn-outline-dark">
                  View the Gallery
                </Link>
              </div>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-2 mt-8 text-charcoal/50">
                <Icon name="lucide:map-pin" size={18} className="text-terra shrink-0" />
                <span>{STUDIO.addressShort}</span>
                <span className="text-charcoal/50">·</span>
                <a
                  href={STUDIO.phoneHref}
                  className="whitespace-nowrap hover:text-charcoal transition-colors"
                >
                  {STUDIO.phoneDisplay}
                </a>
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.3}>
            <HeroSlideshow images={HERO_SLIDES} />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-cream">
        <div className="wrap px-6 py-14 lg:py-16">
          <ScrollReveal>
            <Stats
              items={[
                { value: '25', accent: '+', label: 'Years of teaching' },
                { value: '100', accent: 's', label: 'Student projects created' },
                { value: '6', label: 'Mediums to learn' },
                { value: 'All ages', label: 'Kids, teens and adults welcome' },
              ]}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= WELCOME ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal direction="left" className="relative order-2 lg:order-1">
            <div className="frame-mat max-w-md mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem]">
                <Image
                  src="/images/index/4.1.2.webp"
                  alt="A student painting a detailed interior scene at Beyond the Canvas Art Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-6 right-6 bg-charcoal text-cream rounded-2xl px-6 py-4 shadow-lift max-w-[16rem]">
              <p className="font-serif text-lg leading-snug">
                “Every student is supported at their own pace.”
              </p>
            </div>
          </ScrollReveal>
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                An Art Studio for Kids, Teens, and Adults
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-6">
                Beyond the Canvas is open to everyone. In each class, students are supported
                at their own pace in a friendly, encouraging studio environment where
                curiosity, confidence, and creativity can grow together.
              </p>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-4">
                Students train with a high level of detail and advanced techniques that build
                true artistic mastery, from composition and color harmony to confident
                brushwork and finishing methods.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <ul className="mt-7 space-y-3.5">
                {[
                  'Structured, technique-focused instruction',
                  'Small, personal classes tailored to you',
                  'All materials can be provided',
                  'Flexible scheduling, Monday through Saturday',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg text-charcoal">
                    <span className="w-6 h-6 rounded-full bg-terra/12 text-terra flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="lucide:check" size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-outline-dark mt-9">
                Meet Your Instructor
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMS ================= */}
      <section className="section-pad bg-paper">
        <div className="wrap">
          <ScrollReveal className="max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Painting Lessons in Katy, TX with Real Technique
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-5">
              Develop strong foundations in line, proportion, shading, layering, and color
              control, with clear guidance and meaningful practice in every session.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">
            {featured.map((program, i) => (
              <ScrollReveal key={program.slug} delay={(i % 3) * 0.1} className="h-full">
                <ProgramCard program={program} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center mt-12">
            <Link href="/classes" className="btn-terra">
              See All Classes & Pricing
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= EVENTS ================= */}
      <section className="section-pad bg-charcoal text-cream">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
            <ScrollReveal>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                Private Art Events in Katy, TX
              </h2>
              <p className="text-cream/70 text-lg leading-relaxed mt-5">
                Host your next event at our art studio. We accommodate up to 25 guests for
                any occasion, including corporate parties, birthdays, girls&apos; nights
                out, or casual group gatherings.
              </p>
              <ul className="mt-7 space-y-3.5">
                {[
                  'Dedicated studio space exclusively for your group',
                  'All materials, tools, and aprons provided',
                  'Personal instruction from a lead artist',
                  'Choose your own project — resin, painting, or a custom activity',
                  'Option to bring your own refreshments; snacks provided',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-cream/70">
                    <span className="w-6 h-6 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="lucide:check" size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 content-start">
              {events.map((program, i) => (
                <ScrollReveal key={program.slug} delay={i * 0.1} className="h-full">
                  <Link
                    href={`/${program.slug}`}
                    className="group flex flex-col h-full rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-gold/40 transition-colors"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={program.image}
                        alt={`${program.title} at Beyond the Canvas in Katy, TX`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <p className="font-serif text-xl font-semibold">{program.title}</p>
                      <p className="text-cream/50 mt-2 leading-relaxed flex-1">
                        {program.cardDescription}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-gold font-semibold mt-4">
                        Plan your event
                        <Icon name="lucide:arrow-right" size={16} />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= MEET FARNAZ ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <ScrollReveal>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                Learn from Farnaz Amin, Head Art Instructor
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-6">
                Meet Farnaz Amin, a passionate, kind, and experienced artist. With over 25
                years of teaching experience, she brings passion, creativity, and cultural
                depth to every class and canvas.
              </p>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-4">
                Each class is tailored to the individual student. You are guided with
                intention, then encouraged to push beyond step-by-step instruction so your
                own ideas, style, and artistic voice can fully thrive.
              </p>
              <Link href="/about" className="btn-outline-dark mt-9">
                Read Farnaz&apos;s Biography
              </Link>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="right" className="relative">
            <div className="frame-mat max-w-md mx-auto lg:ml-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem]">
                <Image
                  src="/images/Bio/main_farnaz.webp"
                  alt="Farnaz Amin, artist and head instructor at Beyond the Canvas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= GALLERY STRIP ================= */}
      <section className="section-pad bg-paper">
        <div className="wrap">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                Gallery of Studio Artwork
              </h2>
            </div>
            <Link href="/gallery" className="btn-outline-dark">
              Explore the Gallery
            </Link>
          </ScrollReveal>
        </div>
        <ScrollReveal className="mt-10">
          <Marquee images={STUDIO_STRIP} />
        </ScrollReveal>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section-pad bg-charcoal text-cream">
        <div className="wrap">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Loved by Katy Families
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <Testimonials />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-12">
          <ScrollReveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Best Art Classes in Katy, TX
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-5">
              Direct answers for local families and adults searching for painting lessons
              and art classes in Katy.
            </p>
            <a href={STUDIO.phoneHref} className="btn-outline-dark mt-8">
              <Icon name="lucide:phone" size={18} />
              {STUDIO.phoneDisplay}
            </a>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Faq items={HOME_FAQS} />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-terra text-white">
        <div className="wrap px-6 py-16 sm:py-20 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">Start Your Journey</h2>
            <p className="text-white/80 text-lg leading-relaxed mt-4 max-w-xl mx-auto">
              Classes run Monday through Saturday, and popular sessions fill quickly. Book
              in advance to save your spot.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link
                href="/classes"
                className="inline-flex items-center gap-2 rounded-full bg-white text-terra-dark font-semibold px-8 py-4 hover:bg-cream transition-colors"
              >
                Browse Classes
              </Link>
              <Link
                href="/contact?interest=Private%20events"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 text-white font-semibold px-8 py-4 hover:bg-white/10 transition-colors"
              >
                Contact the Studio
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
