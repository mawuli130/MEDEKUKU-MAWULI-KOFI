import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Download,
  Mail,
  MapPin,
  PlayCircle,
  Stethoscope,
  Wrench,
} from 'lucide-react'
import { HeroBackdrop } from '@/components/hero/HeroBackdrop'
import type { Profile } from '@/types'
import { cn } from '@/lib/utils'
import { HERO_PORTRAIT } from '@/lib/config'

/**
 * Homepage hero.
 *
 * Layout: copy on the left, the technician's cut-out portrait on the right over
 * a deep navy/black scrim on top of the supplied workshop photograph.
 *
 * The portrait is the uploaded profile image, so replacing it in the dashboard
 * replaces it here with no code change. Until one is uploaded we fall back to
 * the supplied brand cut-out rather than a fabricated or placeholder person.
 *
 * The supplied cut-out is 345×337 of usable pixels, so it is capped at 336 px of
 * rendered width (≈ 1.0× on mobile, ≈ 1.8× on a 2× laptop) — beyond that it
 * would visibly soften. It is never stretched: the intrinsic ratio is preserved.
 */
export function HomeHero({ profile }: { profile: Profile }) {
  const hasCv = Boolean(profile.cv_url)
  // Always the background-removed cut-out: the hero composites it over the
  // workshop photograph, and an uploaded rectangular photo would read as a
  // pasted box here. The uploaded photo is shown on the About page instead.
  const portraitSrc = HERO_PORTRAIT
  const name = profile.full_name || 'Medekuku Mawuli Kofi'
  const headline = profile.headline || 'Automotive Electronics & Diagnostic Technician'
  const intro =
    profile.hero_intro ||
    'I specialize in automotive electrical and electronic systems, vehicle diagnostics, ECU-related troubleshooting, and practical workshop repairs. My portfolio showcases real automotive projects, diagnostic procedures, technical demonstrations, and my continuous development in the automotive industry.'

  return (
    <section
      className="relative isolate overflow-hidden border-b border-line/70 bg-ink-950"
      aria-labelledby="hero-heading"
    >
      {/* Photograph, then the scrim that keeps the copy legible. */}
      <HeroBackdrop />
      <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Faint technical grid on top of the scrim, barely visible by design. */}
      <div
        className="grid-overlay pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />

      {/* Cyan light bloom behind the portrait on large screens. */}
      <div
        className="pointer-events-none absolute right-[4%] top-[16%] hidden h-[30rem] w-[30rem] rounded-full lg:block"
        style={{
          background:
            'radial-gradient(circle, rgb(47 220 242 / 0.16) 0%, rgb(42 109 245 / 0.1) 42%, transparent 70%)',
          filter: 'blur(20px)',
          animation: 'var(--animate-glow-pulse)',
        }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-end gap-8 pb-10 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:items-center lg:gap-12 lg:pb-16 lg:pt-20 xl:gap-16">
          {/* ---------------------------- Copy ---------------------------- */}
          <div className="relative z-10 max-w-2xl">
            <div
              className="mb-5 flex flex-wrap items-center gap-2"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '40ms' }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-signal-400/35 bg-signal-400/10 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-signal-200 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-400" />
                </span>
                Available for workshop opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-silver-300 backdrop-blur-sm">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {profile.location || 'Accra, Ghana'}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-[2.5rem] font-semibold leading-[0.95] tracking-tight sm:text-[3.4rem] lg:text-[4rem] xl:text-[4.5rem]"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '120ms' }}
            >
              <span className="block text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.85)]">{name}</span>
              <span className="mt-2 block bg-gradient-to-r from-signal-300 via-signal-400 to-electric-500 bg-clip-text pb-1 text-[1.375rem] leading-[1.12] font-medium tracking-tight text-transparent sm:text-[1.85rem] lg:text-[2.05rem]">
                {headline}
              </span>
            </h1>

            <p
              className="mt-4 flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-silver-400 sm:text-[0.6875rem]"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '200ms' }}
            >
              <span className="rule-signal h-px w-8 shrink-0" aria-hidden="true" />
              Mawuli Engineering &amp; Diagnostic Services
            </p>

            <p
              className="mt-5 max-w-[36rem] text-[0.9375rem] leading-relaxed text-silver-300 drop-shadow-[0_1px_12px_rgba(0,0,0,0.9)] sm:text-base"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '260ms' }}
            >
              {intro}
            </p>

            {/* --------------------------- Actions --------------------------- */}
            <div
              className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '340ms' }}
            >
              <Link to="/projects" className="btn btn-primary group w-full justify-center sm:w-auto">
                <Stethoscope className="h-4 w-4" aria-hidden="true" />
                Explore automotive projects
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link to="/diagnostics" className="btn btn-secondary w-full justify-center sm:w-auto">
                View diagnostic case studies
              </Link>
            </div>

            <div
              className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '420ms' }}
            >
              <Link to="/videos" className="btn btn-ghost btn-on-photo w-full justify-center sm:w-auto">
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Watch my YouTube videos
              </Link>
              <Link to="/contact" className="btn btn-ghost btn-on-photo w-full justify-center sm:w-auto">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact me
              </Link>
              {hasCv ? (
                <a
                  href={profile.cv_url ?? '#'}
                  download
                  className="btn btn-ghost btn-on-photo w-full justify-center sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download my CV
                </a>
              ) : (
                <Link
                  to="/cv"
                  className="btn btn-ghost btn-on-photo w-full justify-center sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download my CV
                </Link>
              )}
            </div>

            {/* ------------------------ Credential strip ---------------------- */}
            <dl
              className="glass edge-light mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/[0.07] rounded-lg px-1 py-3 sm:mt-9"
              style={{ animation: 'var(--animate-hero-in)', animationDelay: '500ms' }}
            >
              <HeroStat label="Discipline" value="Auto electronics" />
              <HeroStat label="Focus" value="Fault diagnosis" />
              <HeroStat label="Base" value="Accra, Ghana" />
            </dl>
          </div>

          {/* -------------------------- Portrait -------------------------- */}
          <div className="relative z-10 flex justify-center lg:justify-end">
            <div className="relative w-[15.5rem] sm:w-[19rem] lg:w-[21rem]">
              {/* Glow + ring behind the subject */}
              <div
                className="pointer-events-none absolute inset-x-2 bottom-0 top-6 rounded-[40%] opacity-70"
                style={{
                  background:
                    'radial-gradient(60% 55% at 50% 62%, rgb(47 220 242 / 0.22), rgb(42 109 245 / 0.1) 55%, transparent 78%)',
                  filter: 'blur(26px)',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-full border border-signal-400/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-3 rounded-full border border-white/[0.07]"
                aria-hidden="true"
              />

              <img
                src={portraitSrc}
                alt={`${name} — ${headline}${profile.location ? `, ${profile.location}` : ''}`}
                width={690}
                height={674}
                fetchPriority="high"
                decoding="async"
                className="relative z-10 w-full select-none drop-shadow-[0_28px_60px_rgba(0,0,0,0.85)]"
                style={{ animation: 'var(--animate-float)' }}
              />

              {/* Grounding shadow under the cut-out */}
              <div
                className="pointer-events-none absolute inset-x-6 -bottom-1 h-6 rounded-[50%] bg-black/60 blur-xl"
                aria-hidden="true"
              />

              {/* Floating capability chip */}
              <div className="glass absolute -left-3 bottom-10 hidden rounded-md px-3 py-2 sm:block lg:-left-8">
                <p className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-signal-200">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Verified workshop work
                </p>
              </div>
              <div className="glass absolute -right-2 top-16 hidden rounded-md px-3 py-2 md:block lg:-right-6">
                <p className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-silver-200">
                  <Wrench className="h-3 w-3 text-signal-400" aria-hidden="true" />
                  ECU · OBD-II · electrical
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade into the expertise strip */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-950 to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}

function HeroStat({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn('px-3 sm:px-4', className)}>
      <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-silver-500 sm:text-[0.625rem]">
        {label}
      </dt>
      <dd className="mt-1 text-[0.75rem] font-medium leading-tight text-silver-100 sm:text-[0.8125rem]">
        {value}
      </dd>
    </div>
  )
}
