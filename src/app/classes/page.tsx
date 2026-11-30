import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import ClassesGrid from '@/components/ClassesGrid'
import Icon from '@/components/Icon'
import { STUDIO } from '@/lib/site'

const STRIP = [
  { icon: 'lucide:palette', big: '4+', small: 'Class types, and more coming soon' },
  { icon: 'lucide:calendar-days', big: '4–8', small: 'Sessions / month' },
  { icon: 'lucide:user', big: '1-on-1', small: 'Classes tailored to you' },
  { icon: 'lucide:package-check', big: '100%', small: 'Materials can be included' },
]

const EVENT_BULLETS = [
  'Dedicated studio space exclusively for your group',
  'All materials, tools, and aprons provided',
  'Personal instruction from a lead artist',
  'Choose your own project — resin, painting, or a custom activity',
  'Option to bring your own refreshments, snacks provided',
]

export default function ClassesPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative bg-charcoal text-cream overflow-hidden">
        <div className="wrap px-6 pt-36 pb-16 sm:pt-44 lg:pt-48 text-center">
          <ScrollReveal direction="none">
            <p className="eyebrow text-gold justify-center">Classes in Katy, TX</p>
          </ScrollReveal>
          <SplitTextReveal
            as="h1"
            onMount
            delay={0.1}
            className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05] mt-6 max-w-4xl mx-auto"
          >
            Lessons in Katy, TX for Every Artist
          </SplitTextReveal>
          <ScrollReveal delay={0.35}>
            <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mt-6 max-w-2xl mx-auto">
              Browse our full range of art classes, from introductory workshops to advanced
              ongoing courses. All skill levels welcome, all materials can be provided.
            </p>
            <p className="inline-flex items-center gap-2.5 mt-7 rounded-full border border-cream/20 px-5 py-2.5 text-cream/70">
              <Icon name="lucide:calendar-clock" size={18} className="text-gold" />
              Classes run Monday through Saturday. Book in advance, popular sessions fill
              quickly.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.45}>
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto mt-12">
              {[
                { src: '/images/sub_page/oil.jpeg', alt: 'Oil painting class at Beyond the Canvas', tilt: '-rotate-2' },
                { src: '/images/sub_page/summer.jpg', alt: 'Summer art camp at Beyond the Canvas', tilt: 'rotate-1' },
                { src: '/images/sub_page/craft.jpg', alt: 'Crafting workshop at Beyond the Canvas', tilt: 'rotate-2' },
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

      {/* ================= GRID ================= */}
      <section className="section-pad bg-paper !pt-12">
        <div className="wrap">
          <ClassesGrid />

          {/* Legacy stat strip */}
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-terra-dark rounded-2xl overflow-hidden mt-16 shadow-lift">
              {STRIP.map((s) => (
                <div key={s.small} className="bg-terra-dark text-white px-6 py-8 text-center">
                  <p className="font-serif text-3xl font-semibold mt-3">{s.big}</p>
                  <p className="text-white/80 mt-1">{s.small}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= PRIVATE EVENTS ================= */}
      <section className="section-pad bg-cream !pt-12">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-paper rounded-[1.25rem] p-8 sm:p-12">
          <ScrollReveal>
            <p className="eyebrow text-terra-dark">Private & Group Art Events</p>
            <h2 className="font-serif text-4xl font-semibold leading-tight mt-4">
              Celebrate Creatively, Together
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-5">
              Transform your next celebration into a creative experience. We host private
              events for birthday parties, hen parties, corporate team-building, date
              nights, and more, all tailored to your group.
            </p>
            <Link href="/contact" className="btn-terra mt-8">
              Plan a Private Event
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <ul className="space-y-4">
              {EVENT_BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 bg-white rounded-2xl px-5 py-4 text-charcoal shadow-card"
                >
                  <span className="w-6 h-6 rounded-full bg-terra/12 text-terra flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="lucide:check" size={15} />
                  </span>
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= HELP CHOOSING ================= */}
      <section className="section-pad bg-charcoal text-cream text-center !pt-12">
        <div className="wrap max-w-2xl">
          <ScrollReveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Need Help Choosing a Class?
            </h2>
            <p className="text-cream/50 text-lg leading-relaxed mt-5">
              Contact our Katy studio and we&apos;ll recommend the best class for your
              goals, schedule, and experience level.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link href="/contact" className="btn-terra">
                Get Personalized Advice
              </Link>
              <a href={STUDIO.phoneHref} className="btn-outline-light">
                <Icon name="lucide:phone" size={18} />
                {STUDIO.phoneDisplay}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
