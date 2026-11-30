import Link from 'next/link'
import Image from 'next/image'
import { Card, Chip } from '@heroui/react'
import Icon from '@/components/Icon'
import type { ProgramMeta } from '@/lib/classes'

/** HeroUI program card used on the home page and the classes index. */
export default function ProgramCard({
  program,
  dark = false,
}: {
  program: ProgramMeta
  dark?: boolean
}) {
  return (
    <Card
      className={`heroui-scope group h-full overflow-hidden rounded-2xl border-0 ${
        dark
          ? 'bg-white/5 text-cream'
          : 'bg-white text-charcoal shadow-[0_24px_50px_-30px_rgba(28,28,28,0.35)]'
      }`}
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={program.image}
          alt={`${program.title} at Beyond the Canvas Art Studio in Katy, TX`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/0 transition-colors duration-500" />
        <Chip
          className="absolute top-4 left-4 bg-charcoal/85 text-cream backdrop-blur"
          size="sm"
        >
          <Chip.Label>{program.level}</Chip.Label>
        </Chip>
      </div>
      <Card.Header className="px-6 pt-5 pb-0">
        <Card.Title className={`font-serif text-2xl font-semibold ${dark ? 'text-cream' : 'text-charcoal'}`}>
          {program.title}
        </Card.Title>
      </Card.Header>
      <Card.Content className="px-6 pt-2">
        <p className={`leading-relaxed ${dark ? 'text-cream/65' : 'text-charcoal/65'}`}>
          {program.cardDescription}
        </p>
        <div
          className={`flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm ${
            dark ? 'text-cream/55' : 'text-charcoal/55'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Icon name="lucide:clock" size={16} className="text-terra" />
            {program.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="lucide:users" size={16} className="text-terra" />
            {program.group}
          </span>
        </div>
      </Card.Content>
      <Card.Footer className="px-6 pb-6 pt-4 mt-auto flex items-center justify-between gap-3">
        <p className="font-serif text-lg font-semibold text-terra">{program.price}</p>
        <Link
          href={`/${program.slug}`}
          className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
            dark ? 'text-gold hover:text-gold-light' : 'text-charcoal hover:text-terra'
          }`}
          aria-label={`View details for ${program.title}`}
        >
          View details
          <Icon
            name="lucide:arrow-right"
            size={17}
            
          />
        </Link>
      </Card.Footer>
    </Card>
  )
}
