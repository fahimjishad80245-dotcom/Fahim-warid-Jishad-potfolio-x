import { ArrowDownRight, ArrowUpRight, Download, Linkedin, UserRound } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const { brand, hero } = siteConfig;
  const hasPortrait = Boolean(brand.portraitSrc.trim());

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center border-b border-ink-primary/10 bg-[#090909] pt-[76px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none editorial-container absolute inset-y-0 left-1/2 hidden -translate-x-1/2 xl:block"
      >
        <div className="h-full w-px bg-ink-primary/[0.04]" />
      </div>

      <div className="editorial-container py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7 lg:pr-8">
            <p className="hero-enter section-eyebrow">{hero.eyebrow}</p>

            <h1 className="hero-enter hero-enter-delay-1 mt-7 font-display text-[clamp(3rem,6.8vw,5.75rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink-primary">
              {hero.headlineFirst}
              <br />
              <span className="italic text-gold-light">{hero.headlineLast}</span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-7 max-w-xl border-l border-gold/45 pl-5 font-sans text-[12px] font-medium uppercase leading-relaxed tracking-[0.2em] text-ink-primary/85 sm:text-[13px]">
              {brand.positioningLine}
            </p>

            <p className="hero-enter hero-enter-delay-3 mt-7 max-w-xl font-sans text-[15px] font-light leading-[1.78] text-ink-secondary sm:text-[16px]">
              {hero.intro}
            </p>

            {/* Primary CTA actions: Download CV, View Projects, Contact + LinkedIn */}
            <div className="hero-enter hero-enter-delay-4 mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={brand.cvUrl}
                download={brand.cvDownloadName}
                className="btn-luxury-primary"
              >
                <Download className="h-4 w-4" strokeWidth={1.6} />
                <span>{hero.cvCta.label}</span>
              </a>

              <a href={hero.primaryCta.href} className="btn-luxury-ghost">
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
              </a>

              <a href={hero.secondaryCta.href} className="btn-luxury-ghost">
                <span>{hero.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>

            <div className="hero-enter hero-enter-delay-4 mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink-primary/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
              <a
                href={brand.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-primary transition-colors hover:text-gold-light"
              >
                <Linkedin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
              </a>
              <span className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {brand.availabilityLabel}
              </span>
            </div>
          </div>

          {/* Right editorial portrait column */}
          <div className="hero-enter hero-enter-delay-2 mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[440px]">
            <figure className="relative p-3 sm:p-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t border-gold/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r border-t border-gold/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-gold/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r border-gold/70"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink-primary/10 bg-[#141414]">
                {hasPortrait ? (
                  <img
                    src={brand.portraitSrc}
                    alt={brand.portraitAlt}
                    width={932}
                    height={1117}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury hover:scale-[1.02]"
                  />
                ) : (
                  <div className="editorial-grid-bg flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <UserRound className="h-10 w-10 text-gold/70" strokeWidth={1} />
                  </div>
                )}
              </div>

              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] uppercase tracking-[0.22em] text-ink-secondary">
                <span>{brand.fullName}</span>
                <span className="text-gold">{brand.locationPlaceholder}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
