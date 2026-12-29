import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROJECT_INFO } from '../data/projectData';

interface NavbarProps {
  onEnquireClick: () => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleNavSelect = () => {
    setIsMobileOpen(false);
  };

  const handleMobileEnquire = () => {
    setIsMobileOpen(false);
    onEnquireClick();
  };

  const navSurface = isScrolled || isMobileOpen
    ? 'bg-cream/95 border-sand/90 text-charcoal shadow-[0_8px_28px_-20px_rgba(22,48,36,0.22)] backdrop-blur-md'
    : 'bg-gradient-to-b from-forest-deep/75 via-forest-deep/35 to-transparent border-transparent text-cream';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${navSurface}`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#home"
          onClick={handleNavSelect}
          className="group flex items-center gap-3 focus-visible:rounded"
          aria-label={`${PROJECT_INFO.brandName} Home`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              isScrolled || isMobileOpen
                ? 'border-gold/50 bg-forest text-cream'
                : 'border-gold-light/60 bg-forest-deep/70 text-cream'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3.5L5.5 18.5H8.1L9.6 14.8H14.4L15.9 18.5H18.5L12 3.5ZM10.4 12.6L12 8.7L13.6 12.6H10.4Z"
                fill="currentColor"
              />
              <line
                x1="7.5"
                y1="20.5"
                x2="16.5"
                y2="20.5"
                stroke="#D4B47C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-[0.14em] sm:text-[1.2rem]">
              {PROJECT_INFO.brandName}
            </span>
            <span
              className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
                isScrolled || isMobileOpen ? 'text-gold' : 'text-gold-light'
              }`}
            >
              {PROJECT_INFO.city}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[15px] font-medium tracking-[0.03em] transition-colors ${
                isScrolled
                  ? 'text-charcoal/85 hover:text-forest'
                  : 'text-cream/90 hover:text-white'
              } after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onEnquireClick}
            className={`hidden cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold tracking-[0.03em] transition-all duration-200 sm:inline-flex ${
              isScrolled || isMobileOpen
                ? 'bg-forest text-cream hover:bg-forest-hover'
                : 'bg-gold-light text-forest-deep hover:bg-cream'
            }`}
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileOpen((open) => !open)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
              isScrolled || isMobileOpen
                ? 'border-sand text-forest hover:bg-limestone'
                : 'border-cream/35 text-cream hover:bg-cream/10'
            }`}
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-sand bg-cream transition-all duration-300 lg:hidden ${
          isMobileOpen ? 'max-h-[calc(100vh-72px)] opacity-100' : 'max-h-0 opacity-0 border-t-transparent'
        }`}
        aria-hidden={!isMobileOpen}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <ul className="divide-y divide-sand/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavSelect}
                  tabIndex={isMobileOpen ? 0 : -1}
                  className="flex items-center justify-between py-3.5 font-serif text-2xl font-medium text-forest transition-colors hover:text-gold"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={handleMobileEnquire}
              tabIndex={isMobileOpen ? 0 : -1}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold tracking-[0.03em] text-cream transition-colors hover:bg-forest-hover"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-3 text-center text-xs text-slate-muted">
              {PROJECT_INFO.fullAddress}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
