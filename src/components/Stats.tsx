export interface StatItem {
  value: string
  /** Short suffix rendered in terracotta after the figure, e.g. "+" or "s". */
  accent?: string
  label: string
}

/**
 * The studio's figures as the legacy site stated them: 25+ years of
 * teaching, hundreds of student projects, six mediums on the class
 * list, and classes open to every age. Set as a quiet editorial row on
 * the cream ground: big serif figures, one hairline rule above, no
 * boxes and no dark strip, so the band reads as part of the page.
 */
export default function Stats({ items }: { items: StatItem[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-charcoal/10 pt-10 sm:pt-12">
      {items.map((item) => (
        <div key={item.label}>
          <p className="font-serif text-5xl sm:text-6xl font-semibold leading-none text-charcoal">
            {item.value}
            {item.accent ? <span className="text-terra">{item.accent}</span> : null}
          </p>
          <p className="mt-3 text-charcoal/55">{item.label}</p>
        </div>
      ))}
    </div>
  )
}
