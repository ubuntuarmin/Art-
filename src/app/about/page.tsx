import Link from 'next/link'
import Image from 'next/image'
import { Chip } from '@heroui/react'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import Icon from '@/components/Icon'

const VALUES = [
  {
    icon: 'lucide:sprout',
    title: 'Inclusive by Design',
    text: 'We welcome everyone — first-timers, seasoned artists, children, seniors. No background, no prior experience, and no "talent" required to walk through our door.',
  },
  {
    icon: 'lucide:target',
    title: 'Skill-First Teaching',
    text: "We believe in building real technical foundations. Farnaz doesn't just inspire — she teaches you to draw, see, and make with growing competence and confidence.",
  },
  {
    icon: 'lucide:heart-handshake',
    title: 'Community Over Competition',
    text: "Art is not a competition. We've built a culture of encouragement, peer learning, and genuine celebration of every student's progress.",
  },
  {
    icon: 'lucide:globe',
    title: 'Cultural Depth',
    text: 'Drawing from her rich cultural background spanning Los Angeles and Iran, Farnaz brings unique perspective and depth to every lesson and artwork.',
  },
  {
    icon: 'lucide:search',
    title: 'Curiosity Over Comfort',
    text: 'We challenge students to push beyond the familiar. Great creative growth lives just outside the edge of what feels safe — we help you find that edge.',
  },
  {
    icon: 'lucide:smile',
    title: 'Joy in the Process',
    text: 'Results matter — but so does the experience of making. Our studio is a place where the act of creating is joyful in itself, not just a means to an end.',
  },
]

const JOURNEY = [
  {
    title: 'The Beginning',
    text: 'Born in Los Angeles to a Persian family, Farnaz has been immersed in art since childhood, surrounded by culture, creativity, and a deep appreciation for beauty.',
  },
  {
    title: 'International Training',
    text: 'Trained in multiple countries and a graduate of art school, she developed a technique that spans oil painting, drawing, resin art, crafts, and fine art.',
  },
  {
    title: 'Recognition',
    text: 'Her work has been exhibited internationally and has won several prestigious awards, each medium a new language to express the world around her.',
  },
  {
    title: '25+ Years of Teaching',
    text: 'With over 25 years of teaching experience, Farnaz brings passion, creativity, and cultural depth to every class and canvas.',
  },
  {
    title: 'Beyond the Canvas',
    text: 'She founded Beyond the Canvas Art Studio & Gallery to share her love of art with all ages, creating a space where anyone can explore, grow, and find their own creative voice.',
  },
  {
    title: 'A Living Art Community',
    text: 'Today, Beyond the Canvas offers oil painting, drawing, crafts, resin art, and fine art classes, art camps, private events, and unforgettable birthday parties.',
  },
]

const STUDIO_FEATURES = [
  'Inspiring gallery and studio space for all ages',
  'Oil painting, drawing, watercolor, acrylic classes',
  'Resin art and crafts workshops',
  'Hands-on art camps for kids and adults',
  'Private events, birthday parties, team-building',
  'Welcoming atmosphere — all levels and ages',
]

export default function AboutPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative bg-charcoal text-cream overflow-hidden">
        <div className="wrap px-6 pt-36 pb-16 sm:pt-44 lg:pt-48 lg:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <ScrollReveal direction="none">
              <p className="eyebrow text-gold">Biography</p>
            </ScrollReveal>
            <SplitTextReveal
              as="h1"
              onMount
              delay={0.1}
              className="font-serif text-6xl sm:text-7xl font-semibold leading-[1.02] mt-6"
            >
              Farnaz Amin
            </SplitTextReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-gold font-serif italic text-2xl mt-4">
                Founder &amp; Studio Director
              </p>
              <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mt-6">
                Born in Los Angeles to a Persian family, Farnaz Amin has been immersed in
                art since childhood. Trained in multiple countries and a graduate of art
                school, she has exhibited her work internationally and won several awards.
                For her, art isn&apos;t just a skill — it&apos;s a way of life.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-8">
                {['25+ Years Teaching', "Int'l Exhibitions", 'All Ages Welcome', 'Award Winning Artist'].map(
                  (chip) => (
                    <Chip key={chip} className="bg-white/8 text-cream border border-white/15" size="lg">
                      <Chip.Label className="font-medium">{chip}</Chip.Label>
                    </Chip>
                  ),
                )}
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="right" delay={0.2}>
            <div className="frame-mat rotate-1 max-w-md mx-auto lg:ml-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem]">
                <Image
                  src="/images/Bio/main_farnaz.webp"
                  alt="Farnaz Amin, founder of Beyond the Canvas Art Studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal direction="left">
            <div className="frame-mat -rotate-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[0.5rem]">
                <Image
                  src="/images/Bio/2_farnaz.webp"
                  alt="Inside Beyond the Canvas studio in Katy, TX"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
          <div>
            <ScrollReveal>
              <p className="eyebrow text-terra">Her Story</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-5">
                From Los Angeles to the World
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="space-y-5 text-charcoal/70 text-lg leading-relaxed mt-6">
                <p>
                  Surrounded by culture, creativity, and a deep appreciation for beauty,
                  she found her calling early and never looked back.
                </p>
                <p>
                  Trained in multiple countries and a graduate of art school, Farnaz has
                  exhibited her work internationally and won several prestigious awards.
                  Her work spans oil painting, drawing, resin art, crafts, and fine art —
                  each medium a new language to express the world around her.
                </p>
                <p>
                  With over 25 years of teaching experience, Farnaz brings passion,
                  creativity, and cultural depth to every class and canvas. She founded
                  Beyond the Canvas Art Studio &amp; Gallery to share her love of art with
                  all ages, creating a space where anyone can explore, grow, and find
                  their own creative voice.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Journey (undated, as on the legacy site) */}
        <div className="wrap mt-20">
          <ScrollReveal>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-center">
              The Journey
            </h3>
          </ScrollReveal>
          <div className="relative mt-12 max-w-3xl mx-auto">
            <div className="absolute left-[1.35rem] sm:left-1/2 top-0 bottom-0 w-px bg-terra/25" aria-hidden="true" />
            {JOURNEY.map((step, i) => (
              <ScrollReveal key={step.title} delay={0.05}>
                <div
                  className={`relative flex gap-6 sm:gap-0 mb-10 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <span className="relative z-10 w-11 h-11 rounded-full bg-terra text-white font-serif font-semibold flex items-center justify-center shrink-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    {i + 1}
                  </span>
                  <div
                    className={`sm:w-[calc(50%-3rem)] ${
                      i % 2 === 0 ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto'
                    }`}
                  >
                    <h4 className="font-serif text-2xl font-semibold">{step.title}</h4>
                    <p className="text-charcoal/65 leading-relaxed mt-2">{step.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="section-pad bg-charcoal text-cream">
        <div className="wrap">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-gold justify-center">What We Stand For</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-5">
              Our Values
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {VALUES.map((value, i) => (
              <ScrollReveal key={value.title} delay={(i % 3) * 0.09} className="h-full">
                <div className="h-full rounded-2xl bg-white/5 border border-white/10 p-7 hover:border-gold/35 transition-colors">
                  <span className="w-12 h-12 rounded-full bg-terra/20 text-terra flex items-center justify-center">
                    <Icon name={value.icon} size={22} className="text-gold" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mt-5">{value.title}</h3>
                  <p className="text-cream/60 leading-relaxed mt-3">{value.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DESIGNED TO INSPIRE ================= */}
      <section className="section-pad bg-cream">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <ScrollReveal>
              <p className="eyebrow text-terra">The Studio</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-5">
                Designed to Inspire
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-6">
                Beyond the Canvas Art Studio &amp; Gallery was designed as a creative
                sanctuary. Every detail, from the lighting to the layout, is crafted to
                put you in a creative mindset the moment you walk in.
              </p>
              <p className="text-charcoal/70 text-lg leading-relaxed mt-4">
                We offer oil painting and drawing, crafts, resin art, and fine art classes,
                hands-on art camps, and a beautiful gallery space for private events,
                parties, and creative gatherings. Everything you need is here; you only
                need to bring yourself.
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.15}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STUDIO_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 bg-white rounded-2xl px-5 py-4 shadow-[0_16px_35px_-25px_rgba(28,28,28,0.4)] text-charcoal/80"
                >
                  <span className="w-6 h-6 rounded-full bg-terra/12 text-terra flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="lucide:check" size={15} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= COMMUNITY CTA ================= */}
      <section className="section-pad bg-paper text-center !py-16">
        <div className="wrap max-w-3xl">
          <ScrollReveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              More Than a Studio. A Community.
            </h2>
            <p className="text-charcoal/65 text-lg leading-relaxed mt-5">
              Beyond the Canvas is home to a vibrant creative community: students who
              become friends, who inspire each other, who share their artistic journeys.
              Come for the classes; stay for the people.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link href="/contact" className="btn-terra">
                Get in Touch
              </Link>
              <Link href="/classes" className="btn-outline-dark">
                Browse Classes
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
