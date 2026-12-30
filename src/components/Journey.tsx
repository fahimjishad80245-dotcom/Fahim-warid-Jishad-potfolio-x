import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Journey() {
  const { journey } = siteConfig;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-b border-ink-primary/10 bg-[#141414] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow justify-center">{journey.eyebrow}</p>
          <h2
            id="journey-heading"
            className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
          >
            {journey.heading}
          </h2>
          <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
            {journey.intro}
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {journey.milestones.map((step, idx) => (
            <Reveal key={step.index} delay={idx * 70} className="h-full">
              <article className="luxury-card flex h-full flex-col justify-between bg-[#090909] p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl italic text-gold/90">
                      {step.index}
                    </span>
                    {idx < journey.milestones.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-gold/55 lg:block"
                        strokeWidth={1.3}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                    {step.stage}
                  </p>
                  <div className="mt-3 h-px w-10 bg-gold/50" aria-hidden="true" />

                  <h3 className="mt-5 font-display text-[22px] font-normal leading-snug text-ink-primary">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] font-light leading-[1.75] text-ink-secondary">
                    {step.summary}
                  </p>
                </div>

                <ul className="mt-7 space-y-2 border-t border-ink-primary/10 pt-5">
                  {step.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-ink-primary/75"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold/65" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
