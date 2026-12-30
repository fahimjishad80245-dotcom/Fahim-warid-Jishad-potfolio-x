import { ArrowUp, Download, Linkedin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-primary/10 bg-[#090909] py-14">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 items-center justify-center border border-gold/45 font-display text-[13px] tracking-[0.12em] text-ink-primary">
                {siteConfig.brand.monogram}
              </span>
              <div>
                <p className="font-display text-lg text-ink-primary">
                  {siteConfig.brand.fullName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  {siteConfig.brand.title}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-[13px] font-light leading-relaxed text-ink-secondary">
              {siteConfig.footer.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href={siteConfig.brand.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-primary transition-colors hover:text-gold-light"
              >
                <Linkedin className="h-3.5 w-3.5 text-gold" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteConfig.brand.cvUrl}
                download={siteConfig.brand.cvDownloadName}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-primary transition-colors hover:text-gold-light"
              >
                <Download className="h-3.5 w-3.5 text-gold" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#expertise' },
                { label: 'Experience', href: '#experience' },
                { label: 'Education', href: '#education' },
                { label: 'Certifications', href: '#certifications' },
                { label: 'Projects', href: '#portfolio' },
                { label: 'Services', href: '#services' },
                { label: 'Journey', href: '#journey' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-gold-light"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-2 border border-ink-primary/15 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-ink-secondary transition-colors hover:border-gold hover:text-gold"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-ink-primary/10 pt-6 text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.footer.copyrightHolder}. All rights reserved.
          </p>
          <p>{siteConfig.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
