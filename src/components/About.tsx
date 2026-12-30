import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function About() {
  const { about, brand } = siteConfig;
  const hasPortrait = Boolean(brand.portraitSrc.trim());

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-ink-primary/10 bg-[#141414] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: branding statement & portrait */}
          <Reveal className="lg:col-span-5">
            <p className="section-eyebrow">{about.eyebrow}</p>
            <h2
              id="about-heading"
              className="mt-6 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-normal leading-[1.15] tracking-[-0.015em] text-ink-primary"
            >
              {about.statement}{' '}
              <span className="italic text-gold-light">{about.statementHighlight}</span>
            </h2>
            <div className="mt-10 h-px w-16 bg-gold/60" aria-hidden="true" />
            <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
              Personal Profile
            </p>

            {hasPortrait && (
              <figure className="relative mt-10 max-w-[300px] p-2.5 sm:max-w-[320px]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-gold/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-gold/60"
                />
                <div className="aspect-[4/5] w-full overflow-hidden border border-ink-primary/10 bg-[#090909]">
                  <img
                    src={brand.portraitSrc}
                    alt={brand.portraitAlt}
                    width={932}
                    height={1117}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-ink-secondary">
                  <span>{brand.fullName}</span>
                  <span className="text-gold">{brand.monogram}</span>
                </figcaption>
              </figure>
            )}
          </Reveal>

          {/* Right column: grounded narrative, career goal & principles */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="space-y-5">
                {about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`font-sans font-light leading-[1.82] ${
                      idx === 0
                        ? 'text-[16px] text-ink-primary/92 sm:text-[17px]'
                        : 'text-[15px] text-ink-secondary'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-10 border border-gold/25 bg-[#090909] p-6 sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                  {about.goalTitle}
                </p>
                <p className="mt-3 font-display text-[20px] font-normal leading-relaxed text-ink-primary">
                  {about.goalBody}
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 grid grid-cols-1 gap-px border border-ink-primary/10 bg-ink-primary/10 sm:grid-cols-3">
                {about.principles.map((item) => (
                  <div key={item.numeral} className="bg-[#090909] p-6">
                    <span className="font-display text-lg italic text-gold">{item.numeral}</span>
                    <h3 className="mt-3 font-sans text-[13px] font-medium tracking-[0.06em] text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] font-light leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
