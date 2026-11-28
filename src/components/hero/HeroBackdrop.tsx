import { cn } from '@/lib/utils'

/**
 * Decorative hero photograph, served as a responsive <picture>.
 *
 * The supplied workshop image is 1672×941. We ship four WebP widths plus two
 * JPEG fallbacks so no device downloads more than it can display, and the
 * smallest phones get a 49 KB file rather than 2 MB. The image is purely
 * decorative (the copy carries the meaning), so it is marked aria-hidden and
 * exposed to assistive technology nowhere.
 *
 * `object-position` is a prop because the framing that keeps the car visible
 * differs on a 390 px phone from a 1920 px monitor — the car sits right of
 * centre in the source.
 */
export function HeroBackdrop({
  className,
  imgClassName,
  position = '68% 58%',
}: {
  className?: string
  imgClassName?: string
  position?: string
}) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <picture>
        <source
          type="image/webp"
          srcSet="/images/hero/workshop-768.webp 768w, /images/hero/workshop-1024.webp 1024w, /images/hero/workshop-1440.webp 1440w, /images/hero/workshop-1920.webp 1920w"
          sizes="100vw"
        />
        <source
          type="image/jpeg"
          srcSet="/images/hero/workshop-1024.jpg 1024w, /images/hero/workshop-1920.jpg 1920w"
          sizes="100vw"
        />
        <img
          src="/images/hero/workshop-1440.webp"
          alt=""
          width={1672}
          height={941}
          decoding="async"
          fetchPriority="high"
          className={cn('h-full w-full object-cover', imgClassName)}
          style={{ objectPosition: position }}
        />
      </picture>
    </div>
  )
}
