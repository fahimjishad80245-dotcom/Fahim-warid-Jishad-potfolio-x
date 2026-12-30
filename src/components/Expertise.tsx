import { BarChart3, Film, Target, Users, Wrench } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { SkillCategory, SkillTier } from '../types/content';
import { Reveal } from './Reveal';

const categoryIconMap: Record<SkillCategory['icon'], typeof Target> = {
  target: Target,
  barChart: BarChart3,
  wrench: Wrench,
  film: Film,
  users: Users,
};

function getSkillBadgeClasses(tier: SkillTier): string {
  if (tier === 'practical') {
    return 'border-gold/40 bg-gold/10 text-ink-primary';
  }
  if (tier === 'basic') {
    return 'border-ink-primary/15 bg-[#090909] text-ink-secondary';
  }
  return 'border-ink-primary/12 bg-[#0E0E0E] text-ink-primary/85';
}

export function Expertise() {
  const { skills } = siteConfig;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-ink-primary/10 bg-[#090909] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="section-eyebrow">{skills.eyebrow}</p>
            <h2
              id="expertise-heading"
              className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
            >
              {skills.heading}
            </h2>
            <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
              {skills.intro}
            </p>
          </Reveal>

          {/* Transparent tier legend */}
          <Reveal
            delay={90}
            className="flex flex-wrap items-center gap-5 border border-ink-primary/10 bg-[#141414] px-5 py-3.5 text-[10.5px] uppercase tracking-[0.16em]"
          >
            <span className="inline-flex items-center gap-2 text-ink-primary">
              <span className="h-2 w-2 bg-gold" aria-hidden="true" />
              Practical
            </span>
            <span className="inline-flex items-center gap-2 text-ink-secondary">
              <span className="h-2 w-2 border border-ink-secondary/70" aria-hidden="true" />
              Basic / Foundational
            </span>
            <span className="inline-flex items-center gap-2 text-ink-primary/80">
              <span className="h-2 w-2 rounded-full bg-gold/55" aria-hidden="true" />
              Working Tool Knowledge
            </span>
          </Reveal>
        </div>

        {/* Categorized skill panels */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-6">
          {skills.categories.map((category, idx) => {
            const Icon = categoryIconMap[category.icon];
            // Clean balanced editorial spans: 3+3, 3+3, full-width Soft Skills OR 4+2 etc.
            const spanClass =
              idx === 0 || idx === 3
                ? 'lg:col-span-4'
                : idx === 1 || idx === 2
                  ? 'lg:col-span-2'
                  : 'lg:col-span-6';

            return (
              <Reveal key={category.id} delay={idx * 55} className={`h-full ${spanClass}`}>
                <article className="luxury-card flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center border border-gold/30 bg-[#090909] text-gold">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div>
                          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                            Category {category.index}
                          </span>
                          <h3 className="mt-0.5 font-display text-[23px] font-normal leading-tight text-ink-primary">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-[13.5px] font-light leading-relaxed text-ink-secondary">
                      {category.subtitle}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[12px] tracking-[0.02em] ${getSkillBadgeClasses(
                            skill.tier,
                          )}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 ${
                              skill.tier === 'practical'
                                ? 'bg-gold'
                                : skill.tier === 'basic'
                                  ? 'border border-ink-secondary/75'
                                  : 'rounded-full bg-gold/60'
                            }`}
                          />
                          <span>{skill.name}</span>
                          {skill.note && (
                            <span className="border-l border-ink-primary/15 pl-2 text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                              {skill.note}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {category.disclaimer && (
                    <p className="mt-6 border-t border-ink-primary/10 pt-4 text-[11.5px] font-light text-ink-muted">
                      {category.disclaimer}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <p className="mt-8 border-l border-gold/40 pl-4 text-[12px] font-light text-ink-muted">
            {skills.honestyNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
