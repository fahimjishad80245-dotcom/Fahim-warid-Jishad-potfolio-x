import { Briefcase, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Experience() {
  const { experience } = siteConfig;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-ink-primary/10 bg-[#141414] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="section-eyebrow">{experience.eyebrow}</p>
            <h2
              id="experience-heading"
              className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
            >
              {experience.heading}
            </h2>
            <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
              {experience.intro}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l border-ink-primary/10 pl-6 sm:pl-9">
              {experience.items.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 70}>
                  <li className="relative border border-ink-primary/10 bg-[#090909] p-7 transition-colors duration-300 hover:border-gold/40 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-9 h-2.5 w-2.5 bg-gold sm:-left-[41px]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 border border-ink-primary/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                        <MapPin className="h-3 w-3 text-gold/80" />
                        <span>{item.employmentType}</span>
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-3">
                      <Briefcase className="mt-1.5 h-4 w-4 shrink-0 text-gold/80" strokeWidth={1.5} />
                      <div>
                        <h3 className="font-display text-[25px] font-normal leading-tight text-ink-primary">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium tracking-[0.06em] text-gold-light">
                          {item.company}
                          <span className="mx-2 text-ink-muted">·</span>
                          <span className="font-normal text-ink-secondary">{item.location}</span>
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-[14.5px] font-light leading-[1.75] text-ink-secondary">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-ink-primary/10 pt-5">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-[13.5px] font-light leading-relaxed text-ink-primary/85"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.placeholderNote && (
                      <p className="mt-5 border-l border-gold/35 pl-3.5 text-[11.5px] font-light text-ink-muted">
                        {item.placeholderNote}
                      </p>
                    )}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
