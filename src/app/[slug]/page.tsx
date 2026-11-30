import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Chip } from '@heroui/react'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import BookingButtons from '@/components/Booking'
import Testimonials from '@/components/Testimonials'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import { LANDING_PAGES, LANDING_PAGES_BY_SLUG } from '@/lib/landings'
import { PROGRAMS, PROGRAMS_BY_SLUG } from '@/lib/classes'
import { STUDIO } from '@/lib/site'
import { SITE_URL } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return LANDING_PAGES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const landing = LANDING_PAGES_BY_SLUG[slug]
  if (!landing) return {}
  return {
    title: landing.seoTitle,
    description: landing.seoDescription,
    alternates: { canonical: `/${landing.slug}` },
    openGraph: {
      type: 'website',
      url: `/${landing.slug}`,
      title: landing.seoTitle,
      description: landing.seoDescription,
      images: [{ url: landing.image, alt: landing.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: landing.seoTitle,
      description: landing.seoDescription,
      images: [landing.image],
    },
  }
}

export default async function LandingPage({ params }: PageProps) {
  const { slug } = await params
  const landing = LANDING_PAGES_BY_SLUG[slug]
  const program = PROGRAMS_BY_SLUG[slug]
  if (!landing || !program) notFound()

  const others = PROGRAMS.filter((p) => p.slug !== slug).slice(0, 3)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: landing.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Classes', item: `${SITE_URL}/classes` },
      { '@type': 'ListItem', position: 3, name: landing.h1, item: `${SITE_URL}/${slug}` },
    ],
  }

  const facts = [
    { icon: 'lucide:signal', label: 'Level', value: program.level },
    { icon: 'lucide:clock', label: 'Duration', value: program.duration },
    { icon: 'lucide:users', label: 'Group', value: program.group },
    { icon: 'lucide:calendar-days', label: 'Schedule', value: program.schedule },
    { icon: 'lucide:tag', label: 'Pricing', value: program.price },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative bg-charcoal text-cream overflow-hidden">
        <div className="wrap px-6 pt-36 pb-16 sm:pt-44 lg:pt-48 lg:pb-20">
          <ScrollReveal direction="none">
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 text-cream/50 hover:text-gold transition-colors"
            >
              <Icon name="lucide:arrow-left" size={17} />
              Back to all classes
            </Link>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
            <div>
              <ScrollReveal direction="none">
                <p className="eyebrow text-gold">Katy, TX · {program.categoryLabel}</p>
              </ScrollReveal>
              <SplitTextReveal
                as="h1"
                onMount
                delay={0.1}
                className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05] mt-5"
              >
                {landing.h1}
              </SplitTextReveal>
              <ScrollReveal delay={0.35}>
                <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mt-6">
                  {landing.hero}
                </p>
                <div className="mt-8">
                  <BookingButtons program={program} variant="light" />
                </div>
                <p className="text-cream/50 mt-5">
                  Questions? Call{' '}
                  <a href={STUDIO.phoneHref} className="text-gold hover:underline">
                    {STUDIO.phoneDisplay}
                  </a>
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right" delay={0.25}>
              <div className="frame-mat rotate-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[0.5rem]">
                  <Image
                    src={program.image}
                    alt={`${landing.h1} at Beyond the Canvas Art Studio in Katy, TX`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Fact strip */}
          <ScrollReveal delay={0.15}>
            <dl className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-px bg-cream/10 rounded-2xl overflow-hidden mt-14">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-charcoal px-5 py-5">
                  <dt className="flex items-center gap-2 text-cream/50 text-sm">
                    <Icon name={fact.icon} size={16} className="text-terra" />
                    {fact.label}
                  </dt>
                  <dd className="font-semibold mt-1.5 leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= OVERVIEW + LEARN ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
          <ScrollReveal>
            <p className="eyebrow text-terra-dark">Class Overview</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-4">
              About this {program.category === 'events' ? 'event' : 'class'}
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-6">{landing.overview}</p>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-4">{landing.why}</p>
            <div className="flex flex-wrap gap-2.5 mt-8">
              <Chip className="bg-terra/10 text-terra-dark" size="lg">
                <Chip.Label>{program.schedule}</Chip.Label>
              </Chip>
              <Chip className="bg-gold/15 text-charcoal" size="lg">
                <Chip.Label>{program.price}</Chip.Label>
              </Chip>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <div className="bg-white rounded-2xl p-7 sm:p-8 shadow-lift">
              <h3 className="font-serif text-2xl font-semibold flex items-center gap-3">
                <span className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 bg-terra-dark">
                  <Icon name={program.icon} size={19} />
                </span>
                What You Will Learn
              </h3>
              <ul className="mt-6 space-y-4">
                {landing.learn.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-charcoal/70 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-terra/12 text-terra flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="lucide:check" size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="section-pad bg-paper !pt-12">
        <div className="wrap">
          <ScrollReveal>
            <p className="eyebrow text-terra-dark">How It Works</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-4">
              How this {program.category === 'events' ? 'session' : 'class'} works
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {landing.steps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.1} className="h-full">
                <div className="bg-white rounded-2xl p-7 h-full shadow-card">
                  <p className="font-serif text-5xl font-semibold text-terra/25">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold mt-3">{step.title}</h3>
                  <p className="text-charcoal/70 leading-relaxed mt-3">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.1}>
            <div className="mt-10 bg-charcoal text-cream rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold">Who this is for</h3>
                <p className="text-cream/70 text-lg leading-relaxed mt-2 max-w-2xl">
                  {landing.idealFor}
                </p>
              </div>
              <BookingButtons program={program} variant="light" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section-pad bg-charcoal text-cream">
        <div className="wrap">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow text-gold justify-center">What People Say</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-5">
              Loved by Katy Families
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <Testimonials />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section-pad bg-cream !pt-12">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-12">
          <ScrollReveal>
            <p className="eyebrow text-terra-dark">Good to Know</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-4">
              Frequently Asked Questions
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-5">
              Need guidance? Contact Beyond the Canvas Art Studio for schedule
              recommendations, pricing, and enrollment support for Katy-area students.
            </p>
            <Link href="/contact" className="btn-outline-dark mt-8">
              Contact the Studio
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Faq items={landing.faqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= EXPLORE OTHERS ================= */}
      <section className="section-pad bg-charcoal text-cream !pt-12">
        <div className="wrap">
          <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">Explore Other Katy Class Options</h2>
            <Link href="/classes" className="btn-outline-light">
              All Classes
            </Link>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-9">
            {others.map((other, i) => (
              <ScrollReveal key={other.slug} delay={i * 0.08}>
                <Link
                  href={`/${other.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-gold/40 transition-colors"
                >
                  <span className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 bg-terra-dark">
                    <Icon name={other.icon} size={21} />
                  </span>
                  <span>
                    <span className="font-serif text-xl font-semibold block">{other.title}</span>
                    <span className="text-cream/50">{other.price}</span>
                  </span>
                  <Icon
                    name="lucide:arrow-up-right"
                    size={19}
                    className="ml-auto text-gold shrink-0"
                  />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
