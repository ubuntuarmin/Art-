'use client'
import { motion, useReducedMotion, useScroll, useTransform, useMotionTemplate } from 'framer-motion'

const TEXT = 'Art Classes in Katy, TX at Beyond the Canvas'

/**
 * The hero headline at display scale (Round 4, after the b-egg.farm
 * study): one serif voice set very large with tight leading, words
 * rising in with a stagger, and the final word — "Canvas" — filled
 * with a studio painting via background-clip: text. The painting is
 * the roses canvas from the studio slideshow, so the fill is the
 * studio's own work, not a stock texture.
 */
const MASK_WORD = 'Canvas'
const MASK_IMAGE = '/images/Slideshow/2.3.webp'

export default function MaskedHeadline() {
  const reduce = useReducedMotion()
  const words = TEXT.split(' ')
  // As the visitor scrolls away from the hero, the painting inside
  // "Canvas" drifts, so the letters reveal a different part of the
  // roses canvas. Owner request, 2026-11-30.
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 650], [12, 88])
  const maskBgPos = useMotionTemplate`50% ${bgY}%`

  if (reduce) {
    return <h1 className="font-serif h-display-hero font-semibold">{TEXT}</h1>
  }

  return (
    <motion.h1
      className="font-serif h-display-hero font-semibold"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.055, delayChildren: 0.15 } },
      }}
      aria-label={TEXT}
    >
      {words.map((word, i) => {
        const isMask = word === MASK_WORD
        // The masked word is NOT placed inside the overflow-hidden rise
        // wrapper: background-clip:text + a transformed, clipped ancestor
        // makes Chrome slice the glyph tops. It rises and fades instead.
        if (isMask) {
          return (
            <span key={i} className="inline-block" aria-hidden="true">
              <motion.span
                className="inline-block will-change-transform text-mask-img"
                style={{
                  backgroundImage: `url(${MASK_IMAGE})`,
                  backgroundSize: '135% auto',
                  backgroundPosition: reduce ? '50% 32%' : maskBgPos,
                }}
                variants={{
                  hidden: { y: '0.35em', opacity: 0 },
                  show: {
                    y: '0em',
                    opacity: 1,
                    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {word}
                {i < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          )
        }
        return (
          <span
            key={i}
            className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
            aria-hidden="true"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '112%' },
                show: {
                  y: '0%',
                  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        )
      })}
    </motion.h1>
  )
}
