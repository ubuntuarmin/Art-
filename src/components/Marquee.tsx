import Image from 'next/image'
import Link from 'next/link'

export interface MarqueeImage {
  src: string
  alt: string
}

/**
 * A slow, full-bleed strip of real studio photography. The track is
 * duplicated once for a seamless loop, pauses on hover, and stands
 * still under prefers-reduced-motion (see globals.css).
 */
export default function Marquee({ images }: { images: MarqueeImage[] }) {
  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 gap-5 pr-5" aria-hidden={ariaHidden || undefined}>
      {images.map((img) => (
        <Link
          key={img.src}
          href="/gallery"
          tabIndex={ariaHidden ? -1 : undefined}
          className="relative block h-44 w-64 sm:h-52 sm:w-80 shrink-0 overflow-hidden rounded-2xl"
        >
          <Image
            src={img.src}
            alt={ariaHidden ? '' : img.alt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 256px, 320px"
            className="object-cover"
          />
        </Link>
      ))}
    </div>
  )

  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
