import { Award, CheckCircle2, GraduationCap } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Education() {
  const { education, certifications } = siteConfig;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-ink-primary/10 bg-[#090909] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Education block */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-eyebrow">{education.eyebrow}</p>
              <h2
                id="education-heading"
                className="mt-6 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.15] text-ink-primary"
              >
                {education.heading}
              </h2>
            </Reveal>

            <div className="mt-10 space-y-6">
              {education.items.map((item) => (
                <Reveal key={item.id} delay={70}>
                  <article className="luxury-card p-7 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                        {item.period}
                      </span>
                      <span className="border border-gold/45 bg-gold/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-light">
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-6 flex h-10 w-10 items-center justify-center border border-gold/30 bg-[#090909] text-gold">
                      <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                    </div>

                    <h3 className="mt-5 font-display text-[24px] font-normal leading-snug text-ink-primary">
                      {item.degree}
                    </h3>
                    <p className="mt-2 text-[13px] font-medium tracking-[0.04em] text-gold-light">
                      {item.institution}
                    </p>
                    <p className="mt-4 text-[13.5px] font-light leading-[1.75] text-ink-secondary">
                      {item.notes}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications block (dedicated #certifications anchor) */}
          <div id="certifications" className="scroll-mt-24 lg:col-span-7">
            <Reveal>
              <p className="section-eyebrow">{certifications.eyebrow}</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.15] text-ink-primary">
                {certifications.heading}
              </h2>
              <p className="mt-4 text-[14.5px] font-light leading-[1.75] text-ink-secondary">
                {certifications.intro}
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {certifications.items.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 60} className="h-full">
                  <article
                    className={`luxury-card flex h-full flex-col justify-between p-6 sm:p-7 ${
                      cert.isPlaceholder ? 'border-dashed border-ink-primary/20 bg-[#111111]' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center border border-gold/30 bg-[#090909] text-gold">
                          <Award className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.16em] ${
                            cert.isPlaceholder
                              ? 'border-ink-primary/15 text-ink-muted'
                              : 'border-gold/45 bg-gold/10 text-gold-light'
                          }`}
                        >
                          {!cert.isPlaceholder && <CheckCircle2 className="h-3 w-3" />}
                          {cert.status}
                        </span>
                      </div>

                      <p className="mt-5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-gold">
                        {cert.issuer} · {cert.platform}
                      </p>
                      <h3 className="mt-2 font-display text-[21px] font-normal leading-snug text-ink-primary">
                        {cert.title}
                      </h3>
                      <p className="mt-3 text-[13px] font-light leading-[1.7] text-ink-secondary">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-ink-primary/10 pt-4 text-[11px] text-ink-muted">
                      <p>{cert.dateLabel}</p>
                      <p className="mt-1 text-gold/75">{cert.verificationLabel}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
