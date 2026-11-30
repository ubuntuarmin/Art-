'use client'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Button, Card } from '@heroui/react'
import ScrollReveal from '@/components/ScrollReveal'
import SplitTextReveal from '@/components/SplitTextReveal'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import { CONTACT_FAQS, EMAILJS, STUDIO } from '@/lib/site'

const INTERESTS = [
  'Oil painting',
  'Drawing',
  'Dot mandala',
  'Resin Art',
  'Acrylic',
  'Water color',
  'Charcoal',
  'Crafts',
  'Private events',
  'Other',
]

const SPECIFY_FOR = ['crafts', 'private events', 'other']

const inputClass =
  'w-full px-4 py-3.5 rounded-xl border border-charcoal/15 bg-cream text-charcoal placeholder-charcoal/35 focus:outline-none focus:border-terra focus:ring-4 focus:ring-terra/15 transition text-base'
const labelClass = 'block text-sm font-semibold text-charcoal/70 mb-2'

function ContactForm() {
  const searchParams = useSearchParams()
  const interestParam = searchParams.get('interest') ?? ''
  const initialInterest = INTERESTS.includes(interestParam) ? interestParam : ''

  const [form, setForm] = useState({
    fname: '',
    lname: '',
    email: '',
    phone: '',
    interest: initialInterest,
    specify: '',
    level: '',
    preferredDays: '',
    message: '',
    newsletter: false,
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  const showSpecify = SPECIFY_FOR.includes(form.interest.toLowerCase())

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const value =
        e.target.type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : e.target.value
      setForm((prev) => ({ ...prev, [key]: value }))
    }

  /** Sends through EmailJS with the exact template params of the legacy form. */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorText('')
    const templateParams = {
      first_name: form.fname,
      last_name: form.lname,
      email: form.email,
      phone: form.phone || 'None',
      class: form.interest + (showSpecify && form.specify ? ` - ${form.specify}` : ''),
      level: form.level,
      days: form.preferredDays,
      message: form.message || 'No message',
      promo: form.newsletter ? 'Yes' : 'No',
    }
    try {
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, templateParams, {
        publicKey: EMAILJS.publicKey,
      })
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setErrorText(
        'Something went wrong sending your enquiry. Please try again, or reach us at ' +
          STUDIO.email +
          ' / ' +
          STUDIO.phoneDisplay +
          '.',
      )
      console.error('EmailJS send failed', err)
    }
  }

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 px-4"
        role="status"
      >
        <span className="w-16 h-16 rounded-full bg-terra/12 text-terra inline-flex items-center justify-center">
          <Icon name="lucide:check" size={30} />
        </span>
        <h3 className="font-serif text-3xl font-semibold text-charcoal mt-6">Message received</h3>
        <p className="text-charcoal/70 text-lg leading-relaxed mt-3 max-w-md mx-auto">
          Thank you for getting in touch. We&apos;ll respond to your enquiry within one
          business day. In the meantime, feel free to browse our full class schedule.
        </p>
        <Link href="/classes" className="btn-terra mt-8">
          Browse Classes
        </Link>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fname" className={labelClass}>
            First Name *
          </label>
          <input
            id="fname"
            type="text"
            required
            placeholder="Your first name"
            value={form.fname}
            onChange={set('fname')}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lname" className={labelClass}>
            Last Name *
          </label>
          <input
            id="lname"
            type="text"
            required
            placeholder="Your last name"
            value={form.lname}
            onChange={set('lname')}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={set('email')}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="(555) 000-0000"
            value={form.phone}
            onChange={set('phone')}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className={labelClass}>
          Which class are you interested in? *
        </label>
        <select
          id="interest"
          required
          value={form.interest}
          onChange={set('interest')}
          className={`${inputClass} appearance-none`}
        >
          <option value="" disabled>
            Select a class
          </option>
          {INTERESTS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {showSpecify && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <label htmlFor="specify" className={labelClass}>
            Please specify *
          </label>
          <input
            id="specify"
            type="text"
            required={showSpecify}
            placeholder="Tell us more details..."
            value={form.specify}
            onChange={set('specify')}
            className={inputClass}
          />
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="level" className={labelClass}>
            Your Experience Level *
          </label>
          <input
            id="level"
            type="text"
            required
            placeholder="e.g., Complete beginner, Intermediate"
            value={form.level}
            onChange={set('level')}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="preferredDays" className={labelClass}>
            Your Preferred Day(s) *
          </label>
          <input
            id="preferredDays"
            type="text"
            required
            placeholder="e.g., Weekday mornings"
            value={form.preferredDays}
            onChange={set('preferredDays')}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us a bit about what you're looking for, or ask us anything..."
          value={form.message}
          onChange={set('message')}
          className={`${inputClass} resize-none`}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer text-charcoal/70">
        <input
          type="checkbox"
          checked={form.newsletter}
          onChange={set('newsletter')}
          className="mt-1 w-5 h-5 rounded accent-[#C4622D]"
        />
        <span>
          Yes, I&apos;d like to receive news about upcoming classes, new courses, and
          studio events.
        </span>
      </label>

      {status === 'error' && (
        <p className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3" role="alert">
          {errorText}
        </p>
      )}

      <Button
        type="submit"
        isDisabled={status === 'sending'}
        className="bg-terra-dark text-white font-semibold rounded-full w-full h-13 text-lg shadow-[0_8px_16px_-8px_rgba(28,28,28,0.4)] hover:bg-terra transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send My Enquiry'}
        <Icon name="lucide:send" size={18} />
      </Button>
    </form>
  )
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CONTACT_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative bg-charcoal text-cream overflow-hidden">
        <div className="wrap px-6 pt-36 pb-16 sm:pt-44 lg:pt-48 text-center">
          <ScrollReveal direction="none">
            <p className="eyebrow text-gold justify-center">Get in Touch</p>
          </ScrollReveal>
          <SplitTextReveal
            as="h1"
            onMount
            delay={0.1}
            className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05] mt-6 max-w-3xl mx-auto"
          >
            Art Studio in Katy, TX — Contact Beyond the Canvas
          </SplitTextReveal>
          <ScrollReveal delay={0.35}>
            <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mt-6 max-w-2xl mx-auto">
              Ready to start creating? Fill out the form below to enquire about classes,
              private events, birthday parties, or just say hello. We respond to all
              enquiries within one business day.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= FORM + INFO ================= */}
      <section className="section-pad bg-cream !pt-12">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-10 items-start">
          <ScrollReveal direction="left">
            <Card className="heroui-scope bg-white rounded-[1.25rem] border-0 shadow-frame p-7 sm:p-10">
              <h2 className="font-serif text-3xl font-semibold text-charcoal">Send Us a Message</h2>
              <p className="text-charcoal/50 mt-2 mb-8">
                Fill in the form and we&apos;ll be in touch within one business day.
              </p>
              <Suspense
                fallback={<p className="text-charcoal/50 py-10 text-center">Loading form…</p>}
              >
                <ContactForm />
              </Suspense>
            </Card>
          </ScrollReveal>

          <div className="space-y-6">
            <ScrollReveal direction="right">
              <div className="bg-charcoal text-cream rounded-[1.25rem] p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-gold">Studio Info</h3>
                <div className="space-y-5 mt-6">
                  <p className="flex gap-3.5">
                    <Icon name="lucide:map-pin" size={21} className="text-terra shrink-0 mt-0.5" />
                    <span>
                      <span className="font-semibold block">Address</span>
                      <span className="text-cream/50">
                        {STUDIO.addressLines[0]}
                        <br />
                        {STUDIO.addressLines[1]}
                      </span>
                    </span>
                  </p>
                  <p className="flex gap-3.5">
                    <Icon name="lucide:phone" size={21} className="text-terra shrink-0 mt-0.5" />
                    <span>
                      <span className="font-semibold block">Phone</span>
                      <a href={STUDIO.phoneHref} className="text-gold hover:underline">
                        {STUDIO.phoneDisplay}
                      </a>
                    </span>
                  </p>
                  <p className="flex gap-3.5">
                    <Icon name="lucide:mail" size={21} className="text-terra shrink-0 mt-0.5" />
                    <span>
                      <span className="font-semibold block">Email</span>
                      <a href={STUDIO.emailHref} className="text-gold hover:underline break-all">
                        {STUDIO.email}
                      </a>
                    </span>
                  </p>
                </div>
                <div className="border-t border-cream/10 mt-7 pt-6">
                  <p className="font-semibold flex items-center gap-2.5">
                    <Icon name="lucide:clock" size={19} className="text-terra" />
                    Studio Hours
                  </p>
                  <dl className="mt-4 space-y-2.5">
                    {STUDIO.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4">
                        <dt className="text-cream/50">{h.days}</dt>
                        <dd className="font-medium text-right">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="border-t border-cream/10 mt-7 pt-6">
                  <p className="font-semibold mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {STUDIO.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${STUDIO.name} on ${s.label}`}
                        className="w-11 h-11 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-terra-dark hover:border-terra-dark hover:text-white transition-colors"
                      >
                        <Icon name={s.icon} size={19} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.1}>
              <div className="rounded-[1.25rem] overflow-hidden shadow-lift">
                <Image
                  src="/images/index/teen_1.webp"
                  alt="Teen students painting during a class at Beyond the Canvas in Katy, TX"
                  width={800}
                  height={600}
                  className="w-full h-56 object-cover block"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.15}>
              <div className="rounded-[1.25rem] overflow-hidden shadow-lift">
                <iframe
                  src={STUDIO.mapsEmbedUrl}
                  title="Map — Beyond the Canvas Art Studio, 25031 Westheimer Pkwy Ste 920, Katy, TX 77494"
                  className="w-full h-72 block border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section-pad bg-paper !pt-12">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-12">
          <ScrollReveal>
            <p className="eyebrow text-terra-dark">Before You Book</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mt-5">
              Katy Art Class Booking FAQ
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mt-5">
              Everything you need to know before your first session.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Faq items={CONTACT_FAQS} />
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
