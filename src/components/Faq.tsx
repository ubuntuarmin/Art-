'use client'
import { Accordion } from '@heroui/react'
import Icon from '@/components/Icon'

export interface FaqItem {
  q: string
  a: string
}

/** HeroUI accordion FAQ, styled for light or dark sections. */
export default function Faq({
  items,
  dark = false,
}: {
  items: FaqItem[]
  dark?: boolean
}) {
  return (
    <Accordion
      className={`heroui-scope w-full rounded-[1.25rem] px-2 sm:px-4 ${
        dark ? 'bg-white/5' : 'bg-white shadow-lift'
      }`}
      variant="surface"
    >
      {items.map((item) => (
        <Accordion.Item key={item.q}>
          <Accordion.Heading>
            <Accordion.Trigger
              className={`text-left text-lg font-semibold py-5 ${
                dark ? 'text-cream' : 'text-charcoal'
              }`}
            >
              {item.q}
              <Accordion.Indicator>
                <Icon name="lucide:chevron-down" size={20} className="text-terra" />
              </Accordion.Indicator>
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body
              className={`text-base leading-relaxed pb-6 pr-4 ${
                dark ? 'text-cream/70' : 'text-charcoal/70'
              }`}
            >
              {item.a}
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  )
}
