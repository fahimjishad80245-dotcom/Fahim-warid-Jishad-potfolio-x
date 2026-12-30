import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { ProjectCategory, ProjectItem } from '../types/content';
import { ProjectPlate } from './ProjectPlate';
import { Reveal } from './Reveal';

interface PortfolioProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function Portfolio({ onOpenProject }: PortfolioProps) {
  const { portfolio } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolio.items;
    return portfolio.items.filter((project) => project.category === activeCategory);
  }, [activeCategory, portfolio.items]);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-b border-ink-primary/10 bg-[#141414] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-8 xl:flex-row xl:items-end">
          <Reveal className="max-w-2xl">
            <p className="section-eyebrow">{portfolio.eyebrow}</p>
            <h2
              id="portfolio-heading"
              className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
            >
              {portfolio.heading}
            </h2>
            <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
              {portfolio.intro}
            </p>
          </Reveal>

          {/* Category filter tabs */}
          <Reveal delay={90}>
            <div
              role="tablist"
              aria-label="Filter case studies by discipline"
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
            >
              {portfolio.categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`whitespace-nowrap border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? 'border-gold bg-gold text-[#090909]'
                        : 'border-ink-primary/15 bg-transparent text-ink-secondary hover:border-gold/50 hover:text-ink-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={110}>
          <p className="mt-8 border-l border-gold/50 bg-[#090909]/65 px-4 py-3 text-[12.5px] font-light leading-relaxed text-ink-secondary">
            {portfolio.disclosureNote}
          </p>
        </Reveal>

        {/* Asymmetric editorial grid (2 lead + 3 row when showing All) */}
        <div
          key={activeCategory}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6"
        >
          {filteredProjects.map((project, idx) => {
            const spanClass =
              activeCategory === 'All'
                ? idx < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : filteredProjects.length === 1
                  ? 'md:col-span-2 lg:col-span-4'
                  : 'lg:col-span-3';

            return (
              <div
                key={project.id}
                style={{ animationDelay: `${idx * 55}ms` }}
                className={`portfolio-card-in h-full ${spanClass}`}
              >
                <article className="luxury-card group flex h-full flex-col overflow-hidden bg-[#090909]">
                  <ProjectPlate
                    variant={project.plateVariant}
                    index={project.index}
                    label={project.plateLabel}
                    meta={project.plateMeta}
                  />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                          {project.code} · {project.category}
                        </span>
                        <span className="border border-gold/35 bg-gold/[0.06] px-2.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-gold-light">
                          {project.classification}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[22px] font-normal leading-[1.25] text-ink-primary transition-colors duration-300 group-hover:text-gold-light sm:text-[23px]">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 text-[11.5px] tracking-[0.04em] text-ink-muted">
                        {project.subtitle}
                      </p>

                      <p className="mt-3.5 text-[13.5px] font-light leading-[1.72] text-ink-secondary">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="border border-ink-primary/10 bg-[#141414] px-2.5 py-1 text-[10.5px] text-ink-primary/75"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 border-t border-ink-primary/10 pt-5">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex w-full items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-ink-primary transition-colors duration-300 group-hover:text-gold-light"
                      >
                        <span>Read Full Documentation</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.6}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
