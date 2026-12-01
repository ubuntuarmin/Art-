/**
 * Class & event program data — rebuilt from the LIVE legacy site.
 *
 * Prices, durations and schedules below are the ones published on the
 * legacy classes.html (the pricing source of truth). Programs that the
 * legacy site lists as "Contact for pricing" keep exactly that wording.
 * An earlier Next draft invented a price catalogue ($250 / $160 / $299 …)
 * that appears nowhere on the live site — it has been removed.
 *
 * Full page copy (overview, what-you-will-learn, steps, FAQs, SEO) for
 * every program lives in src/lib/landings.ts, generated from the legacy
 * SEO landing pages. Detail pages are served at the legacy root slugs
 * (e.g. /oil-painting-sketching-katy-tx), matching the live URLs.
 */

import { PHOTO_MANDALA, PHOTO_CELEBRATION, PHOTO_TEAM, PHOTO_DATENIGHT } from './photos'

export interface ProgramMeta {
  slug: string
  /** Display title used on cards */
  title: string
  /** Iconify icon name (bundled lucide set) */
  icon: string
  category: 'painting' | 'drawing' | 'camps' | 'craft' | 'events'
  categoryLabel: string
  /** Card description, verbatim from legacy classes.html where one exists */
  cardDescription: string
  level: string
  duration: string
  group: string
  schedule: string
  /** Real legacy price line, or "Contact for pricing" */
  price: string
  /** MyStudio booking iframe URL from legacy classes.html, if the program books online */
  bookingUrl?: string
  /** Second booking iframe (Oil Painting's Supply Program) */
  supplyBookingUrl?: string
  /** Value of the legacy contact form's class-interest select for this program */
  contactInterest: string
  image: string
  accent: string
}

export const PROGRAMS: ProgramMeta[] = [
  {
    slug: 'oil-painting-sketching-katy-tx',
    title: 'Oil Painting & Sketching',
    icon: 'lucide:brush',
    category: 'painting',
    categoryLabel: 'Oil Painting Lessons',
    cardDescription:
      'Master colour mixing, brushwork, and composition. A thorough introduction covering colour theory, layering (alla prima & glazing), and still-life painting.',
    level: 'All Levels',
    duration: '1.5–2 hrs',
    group: 'Just you',
    schedule: 'Monday–Saturday · Flexible timing · Once or twice a week',
    price: '$39–50 / session',
    bookingUrl: 'https://cp.mystudio.io/m/?urlparams=8322874323/16404/89985//1766181600',
    supplyBookingUrl: 'https://cp.mystudio.io/m/?urlparams=8322874323/16404/93516//1777563253',
    image: '/images/sub_page/oil.jpeg',
    contactInterest: 'Oil painting',
    accent: '#A04E22',
  },
  {
    slug: 'acrylic-classes-katy-tx',
    title: 'Acrylic Painting',
    icon: 'lucide:palette',
    category: 'painting',
    categoryLabel: 'Craft, Acrylic & Watercolor',
    cardDescription:
      'Work with bold, fast-drying mediums. Learn foundational color theory, heavy body layering techniques, and expressive brush strokes.',
    level: 'All Levels',
    duration: 'Ongoing guided workshops',
    group: 'Small-group studio sessions',
    schedule: 'Weekday and weekend options',
    price: 'Contact for pricing',
    image: '/images/Slideshow/2.3.webp',
    contactInterest: 'Acrylic',
    accent: '#A04E22',
  },
  {
    slug: 'watercolor-classes-katy-tx',
    title: 'Watercolor',
    icon: 'lucide:droplets',
    category: 'painting',
    categoryLabel: 'Craft, Acrylic & Watercolor',
    cardDescription:
      'Explore transparency and fluid transitions. Control wet-on-wet fields, luminosity washes, and intricate detailing techniques.',
    level: 'All Levels',
    duration: 'Multi-session class tracks',
    group: 'Guided workshop format',
    schedule: 'Weekly and weekend options',
    price: 'Contact for pricing',
    image: '/images/Slideshow/2.4.webp',
    contactInterest: 'Water color',
    accent: '#A04E22',
  },
  {
    slug: 'dot-mandala-katy-tx',
    title: 'Dot Mandala',
    icon: 'lucide:circle-dot',
    category: 'drawing',
    categoryLabel: 'Drawing & Illustration',
    cardDescription:
      'Create intricate and meditative dot mandalas using various dotting tools and acrylic paints. Learn techniques for symmetry, color blending, and design.',
    level: 'All Levels',
    duration: '2 hrs',
    group: 'Just you',
    schedule: 'Monday–Saturday · Flexible timing · Once or twice a week',
    price: '$50 / session',
    bookingUrl: 'https://cp.mystudio.io/m/?urlparams=8322874323/16404/89984//1766181600',
    image: PHOTO_MANDALA,
    contactInterest: 'Dot mandala',
    accent: '#A04E22',
  },
  {
    slug: 'resin-art-classes-katy-tx',
    title: 'Resin Art',
    icon: 'lucide:waves',
    category: 'craft',
    categoryLabel: 'Resin Classes',
    cardDescription:
      'Master the brilliant, glossy finish of epoxy resin. Learn safe handling, vibrant pigment blending, and fluid pouring mechanics.',
    level: 'All Levels',
    duration: '2 hrs',
    group: 'Hands-on practical sessions',
    schedule: 'Weekend and evening options',
    price: '$45–50 / session',
    bookingUrl: 'https://cp.mystudio.io/m/?urlparams=8322874323/16404/95761//1785966358',
    image: '/images/Index_Icons/resin.webp',
    contactInterest: 'Resin Art',
    accent: '#A04E22',
  },
  {
    slug: 'crafting-classes-katy-tx',
    title: 'Crafting',
    icon: 'lucide:scissors',
    category: 'craft',
    categoryLabel: 'Craft, Acrylic & Watercolor',
    cardDescription:
      'Explore hands-on creativity through custom textures, structural mediums, and mixed-media crafting designed for all skill levels.',
    level: 'All Levels',
    duration: 'Project-based sessions',
    group: 'Small-group hands-on workshops',
    schedule: 'Flexible weekly schedule',
    price: 'Contact for pricing',
    image: '/images/sub_page/craft.jpg',
    contactInterest: 'Crafts',
    accent: '#A04E22',
  },
  {
    slug: 'summer-art-camp-katy-tx',
    title: 'Summer Art Camp',
    icon: 'lucide:sun',
    category: 'camps',
    categoryLabel: 'Summer Art Camps',
    cardDescription:
      'Engage in diverse art activities daily, including painting, drawing, sculpture, and crafts. Perfect for developing creativity and making new friends in a fun, supportive environment.',
    level: 'For teens and children',
    duration: 'Full day',
    group: 'Ages 6–14',
    schedule: 'Mon – Fri 9:00 am – 2:00 pm',
    price: '$65 / day or $300 for 5 days',
    bookingUrl: 'https://cp.mystudio.io/e/?=8322874323/16404/813270//1775777052',
    image: '/images/sub_page/summer.jpg',
    contactInterest: 'Other',
    accent: '#A04E22',
  },
  {
    slug: 'celebration-art-party-katy-tx',
    title: 'Celebration Sessions',
    icon: 'lucide:party-popper',
    category: 'events',
    categoryLabel: 'Private & Group Events',
    cardDescription:
      'Up to 10 guests · 2–3 hours · Painting, sketching or resin workshop',
    level: 'Private event',
    duration: '2–3 hours',
    group: 'Up to 10 guests',
    schedule: 'By reservation',
    price: 'Contact for pricing',
    image: PHOTO_CELEBRATION,
    contactInterest: 'Private events',
    accent: '#A04E22',
  },
  {
    slug: 'team-building-art-workshop-katy-tx',
    title: 'Team Building',
    icon: 'lucide:users',
    category: 'events',
    categoryLabel: 'Private & Group Events',
    cardDescription:
      '5–15 guests · 2–3 hours · Customisable theme',
    level: 'Private event',
    duration: '2–3 hours',
    group: '5–15 guests',
    schedule: 'By reservation',
    price: 'Contact for pricing',
    image: PHOTO_TEAM,
    contactInterest: 'Private events',
    accent: '#A04E22',
  },
  {
    slug: 'date-night-art-class-katy-tx',
    title: 'Date Night',
    icon: 'lucide:heart',
    category: 'events',
    categoryLabel: 'Private & Group Events',
    cardDescription:
      '2–6 guests · 2 hours · Glass painting or custom activity',
    level: 'Private event',
    duration: '2 hours',
    group: '2–6 guests',
    schedule: 'By reservation',
    price: 'Contact for pricing',
    bookingUrl: 'https://cp.mystudio.io/e/?=8322874323/16404/769402//1770413274',
    image: PHOTO_DATENIGHT,
    contactInterest: 'Private events',
    accent: '#A04E22',
  },
]

export const PROGRAMS_BY_SLUG = Object.fromEntries(
  PROGRAMS.map((p) => [p.slug, p]),
) as Record<string, ProgramMeta>

export const CLASS_CATEGORIES = [
  { id: 'all', label: 'All Classes' },
  { id: 'painting', label: 'Painting' },
  { id: 'drawing', label: 'Drawing' },
  { id: 'craft', label: 'Craft & Resin' },
  { id: 'camps', label: 'Camps' },
  { id: 'events', label: 'Events' },
] as const
