import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, PROJECT_INFO } from '../data/projectData';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="border-t border-cream/10 bg-forest-deep pb-24 pt-16 text-cream/80 sm:pb-12 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-light/50 bg-forest text-cream">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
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
              <span className="font-serif text-xl font-semibold tracking-[0.14em] text-cream">
                {PROJECT_INFO.brandName}
              </span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              Placeholder landing page showcasing a conceptual residential plotted development in{' '}
              {PROJECT_INFO.fullAddress}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="text-cream/75 transition-colors hover:text-gold-light"
                >
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Contact Information (Placeholder)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{PROJECT_INFO.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{PROJECT_INFO.contactPhonePlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{PROJECT_INFO.contactEmailPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 border-t border-cream/10 pt-6 text-xs leading-relaxed text-cream/55">
          <p>
            Disclaimer: This website is a conceptual landing page using placeholder brand details,
            indicative pricing, proposed highlights, editable landmark distances, and illustrative
            imagery. No approvals, legal certifications, possession timelines, or developer
            credentials are claimed. Final project specifications must be verified independently
            before making any real-estate decision.
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-5 flex flex-col gap-3 border-t border-cream/10 pt-5 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {PROJECT_INFO.copyrightYear} {PROJECT_INFO.brandName}. Placeholder copyright notice.
          </p>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="w-fit cursor-pointer underline decoration-cream/30 underline-offset-4 transition-colors hover:text-gold-light hover:decoration-gold-light"
          >
            Privacy Policy
          </button>
        </div>
      </div>
    </footer>
  );
}
