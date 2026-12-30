import {
  ArrowUpRight,
  Clapperboard,
  Compass,
  Globe,
  Layers,
  Megaphone,
  PenTool,
  Target,
  Workflow,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { ServiceItem } from '../types/content';
import { Reveal } from './Reveal';

const serviceIconMap: Record<ServiceItem['icon'], typeof Megaphone> = {
  layers: Layers,
  megaphone: Megaphone,
  compass: Compass,
  globe: Globe,
  pen: PenTool,
  clapperboard: Clapperboard,
  target: Target,
  workflow: Workflow,
};

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { services } = siteConfig;

  const handleInquire = (title: string) => {
    onSelectService?.(title);
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-ink-primary/10 bg-[#090909] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="section-eyebrow">{services.eyebrow}</p>
              <h2
                id="services-heading"
                className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
              >
                {services.heading}
              </h2>
              <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
                {services.intro}
              </p>
              <p className="mt-6 border-l border-gold/40 pl-4 text-[12px] font-light leading-relaxed text-ink-muted">
                {services.scopeNote}
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 border-b border-gold/55 pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <span>Request a custom scope</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <div className="border-t border-ink-primary/10 lg:col-span-8">
            {services.items.map((service, idx) => {
              const Icon = serviceIconMap[service.icon];
              return (
                <Reveal key={service.id} delay={idx * 40}>
                  <article className="group border-b border-ink-primary/10 py-7 transition-colors duration-300 hover:border-gold/40 sm:py-9">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
                      <div className="flex items-center gap-4 sm:col-span-2">
                        <span className="font-display text-lg italic text-gold">
                          {service.index}
                        </span>
                        <Icon
                          className={`h-4 w-4 transition-colors duration-300 ${
                            service.isBasic
                              ? 'text-ink-muted group-hover:text-ink-primary'
                              : 'text-gold/80 group-hover:text-gold-light'
                          }`}
                          strokeWidth={1.5}
                        />
                      </div>

                      <div className="sm:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold/85">
                            {service.tagline}
                          </span>
                          <span
                            className={`border px-2 py-0.5 text-[9.5px] uppercase tracking-[0.14em] ${
                              service.isBasic
                                ? 'border-ink-primary/15 text-ink-muted'
                                : 'border-gold/35 bg-gold/[0.06] text-gold-light'
                            }`}
                          >
                            {service.levelTag}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[24px] font-normal leading-snug text-ink-primary transition-colors duration-300 group-hover:text-gold-light sm:text-[26px]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] font-light leading-[1.72] text-ink-secondary">
                          {service.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-ink-primary/75"
                            >
                              <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="sm:col-span-3 sm:flex sm:justify-end">
                        <button
                          type="button"
                          onClick={() => handleInquire(service.title)}
                          className="inline-flex items-center gap-2 border border-ink-primary/15 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink-primary transition-all duration-300 hover:border-gold hover:text-gold-light"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
