'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@heroui/react'
import Icon from '@/components/Icon'
import type { ProgramMeta } from '@/lib/classes'

function BookingModal({
  url,
  title,
  onClose,
}: {
  url: string
  title: string
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-charcoal/85 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="bg-cream w-full max-w-4xl rounded-t-[1.25rem] sm:rounded-[1.25rem] overflow-hidden shadow-frame"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Book ${title}`}
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-charcoal/10">
          <p className="font-serif text-xl font-semibold text-charcoal">
            Book — <span className="text-terra-dark">{title}</span>
          </p>
          <button
            onClick={onClose}
            aria-label="Close booking"
            className="w-11 h-11 rounded-full bg-terra/10 text-terra-dark flex items-center justify-center hover:bg-terra-dark hover:text-white transition-colors"
          >
            <Icon name="lucide:x" size={20} />
          </button>
        </div>
        <iframe
          src={url}
          title={`Book ${title} — Beyond the Canvas Art Studio`}
          className="w-full block h-[70vh] sm:h-[74vh] bg-white"
          allow="payment *; publickey-credentials-get *; clipboard-write *"
          allowFullScreen
        />
      </motion.div>
    </motion.div>
  )
}

/**
 * Booking actions for a program. Programs with a MyStudio URL book online
 * in a modal (the legacy site's flow); the rest route to the contact form,
 * exactly as the legacy site did.
 */
export default function BookingButtons({
  program,
  variant = 'dark',
  full = false,
}: {
  program: ProgramMeta
  variant?: 'dark' | 'light'
  full?: boolean
}) {
  const [active, setActive] = useState<{ url: string; title: string } | null>(null)

  return (
    <>
      <div className={`flex flex-wrap gap-3 ${full ? 'w-full' : ''}`}>
        {program.bookingUrl ? (
          <Button
            onPress={() => setActive({ url: program.bookingUrl!, title: program.title })}
            className="bg-terra-dark text-white font-semibold rounded-full px-7 h-12 text-base shadow-[0_8px_16px_-8px_rgba(28,28,28,0.4)] hover:bg-terra transition-colors"
          >
            Book Now
          </Button>
        ) : (
          <a href={`/contact?interest=${encodeURIComponent(program.contactInterest)}`} className="btn-terra">
            Contact to Book
          </a>
        )}
        {program.supplyBookingUrl && (
          <Button
            variant="outline"
            onPress={() =>
              setActive({ url: program.supplyBookingUrl!, title: 'Supply Program' })
            }
            className={`font-semibold rounded-full px-6 h-12 text-base ${
              variant === 'dark'
                ? 'border-charcoal/25 text-charcoal hover:bg-charcoal hover:text-cream'
                : 'border-cream/40 text-cream hover:bg-cream hover:text-charcoal'
            }`}
          >
            Supply Program
          </Button>
        )}
      </div>
      <AnimatePresence>
        {active && (
          <BookingModal url={active.url} title={active.title} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
