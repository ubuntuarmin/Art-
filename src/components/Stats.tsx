export interface StatItem {
  value: number
  suffix: string
  label: string
}

/**
 * The studio's real figures, set as plain numbers. An earlier version
 * counted up on scroll; numbers that move on their own explain nothing,
 * so the figures are static now.
 */
export default function Stats({ items, dark = true }: { items: StatItem[]; dark?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden ${
        dark ? 'bg-cream/10' : 'bg-charcoal/10'
      }`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={`px-6 py-8 text-center ${dark ? 'bg-charcoal' : 'bg-white'}`}
        >
          <p
            className={`font-serif tabular-nums text-4xl sm:text-5xl font-semibold ${
              dark ? 'text-gold' : 'text-terra-dark'
            }`}
          >
            {item.value}
            {item.suffix}
          </p>
          <p className={`mt-2 text-sm sm:text-base ${dark ? 'text-cream/50' : 'text-charcoal/50'}`}>
            {item.label}
          </p>
        </div>
      ))}
    </div>
  )
}
