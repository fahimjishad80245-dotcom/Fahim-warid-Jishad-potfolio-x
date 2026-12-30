import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const pendingAnchorRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [
      'top',
      'about',
      'expertise',
      'experience',
      'education',
      'certifications',
      'portfolio',
      'services',
      'journey',
      'contact',
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    // iOS Safari-safe scroll lock that preserves the user's exact scroll position
    const scrollY = window.scrollY;
    const prevStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const onResizeToDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktopMq.addEventListener('change', onResizeToDesktop);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktopMq.removeEventListener('change', onResizeToDesktop);

      document.body.style.position = prevStyles.position;
      document.body.style.top = prevStyles.top;
      document.body.style.left = prevStyles.left;
      document.body.style.right = prevStyles.right;
      document.body.style.width = prevStyles.width;
      document.body.style.overflow = prevStyles.overflow;

      const targetHref = pendingAnchorRef.current;
      pendingAnchorRef.current = null;

      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });

      if (targetHref && targetHref.startsWith('#')) {
        const targetEl = document.getElementById(targetHref.slice(1));
        if (targetEl) {
          requestAnimationFrame(() => {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          });
        }
      }
    };
  }, [menuOpen]);

  const handleLinkClick = (href?: string) => {
    if (menuOpen && href && href.startsWith('#')) {
      pendingAnchorRef.current = href;
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 transition-all duration-500 ease-luxury ${
          menuOpen ? 'z-[100] border-b border-ink-primary/10 bg-[#090909]' : 'z-40'
        } ${
          !menuOpen && scrolled
            ? 'border-b border-ink-primary/10 bg-[#090909]/92 backdrop-blur-md'
            : !menuOpen
              ? 'border-b border-transparent bg-transparent'
              : ''
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:border focus:border-gold focus:bg-[#090909] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-gold"
        >
          Skip to content
        </a>

        <div className="editorial-container flex h-[76px] items-center justify-between">
          {/* Monogram / Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              if (menuOpen) {
                e.preventDefault();
                handleLinkClick('#top');
              }
            }}
            className="group flex items-center gap-3.5 text-ink-primary"
            aria-label={`${siteConfig.brand.fullName} — Home`}
          >
            <span className="flex h-9 w-9 items-center justify-center border border-gold/45 font-display text-[13px] tracking-[0.12em] text-ink-primary transition-colors duration-300 group-hover:border-gold group-hover:text-gold-light">
              {siteConfig.brand.monogram}
            </span>
            <span className="hidden font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-ink-primary/90 sm:inline-block">
              {siteConfig.brand.fullName}
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-8">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href ? 'true' : undefined}
                className={`nav-link ${activeSection === item.href ? 'text-ink-primary' : ''}`}
              >
                {item.label}
              </a>
            ))}

            <a
              href={siteConfig.brand.cvUrl}
              download={siteConfig.brand.cvDownloadName}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
              aria-label="Download CV (PDF)"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>CV</span>
            </a>

            <a
              href="#contact"
              aria-current={activeSection === '#contact' ? 'true' : undefined}
              className={`border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ease-luxury hover:border-gold hover:bg-gold hover:text-[#090909] ${
                activeSection === '#contact'
                  ? 'border-gold bg-gold text-[#090909]'
                  : 'border-gold/55 text-gold'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-ink-primary/15 text-ink-primary transition-colors hover:border-gold hover:text-gold lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay navigation rendered via Portal outside <header>
          so backdrop-blur-md on <header> never clips or traps position: fixed on iOS Safari */}
      {menuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="modal-overlay-in fixed inset-0 z-[90] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overscroll-contain bg-[#090909] px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[100px] lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col">
              {[
                ...siteConfig.nav,
                { label: 'Education', href: '#education' },
                { label: 'Certifications', href: '#certifications' },
                { label: 'Journey', href: '#journey' },
              ].map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-ink-primary/10 py-3.5"
                >
                  <span className="font-display text-2xl font-normal text-ink-primary transition-colors group-hover:text-gold-light">
                    {item.label}
                  </span>
                  <span className="font-sans text-[11px] tracking-[0.22em] text-gold/75">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={siteConfig.brand.cvUrl}
                  download={siteConfig.brand.cvDownloadName}
                  onClick={() => handleLinkClick()}
                  className="btn-luxury-primary w-full"
                >
                  <Download className="h-4 w-4" strokeWidth={1.6} />
                  <span>Download CV</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#contact');
                  }}
                  className="btn-luxury-ghost w-full"
                >
                  Contact
                </a>
              </div>
            </nav>

            <div className="mt-8 border-t border-ink-primary/10 pt-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {siteConfig.brand.title}
              </p>
              <p className="mt-2 text-xs text-ink-secondary">
                {siteConfig.brand.availabilityLabel}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
