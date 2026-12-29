import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface MobileStickyCTAProps {
  onEnquireClick: () => void;
}

/**
 * Displays a compact mobile bottom bar only after the visitor scrolls past the hero
 * and hides it automatically when the enquiry form is visible on screen so it never
 * obscures inputs or buttons.
 */
export function MobileStickyCTA({ onEnquireClick }: MobileStickyCTAProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('home');
    const enquireEl = document.getElementById('enquire');
    if (!heroEl || !enquireEl) return;

    let heroVisible = true;
    let enquireVisible = false;

    const update = () => {
      setVisible(!heroVisible && !enquireVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === 'home') heroVisible = entry.isIntersecting;
          if (entry.target.id === 'enquire') enquireVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0.12 },
    );

    observer.observe(heroEl);
    observer.observe(enquireEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-cream/95 px-4 py-3 shadow-[0_-10px_28px_-14px_rgba(22,48,36,0.22)] backdrop-blur-md transition-transform duration-300 sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
            Starting From
          </p>
          <p className="truncate font-serif text-lg font-semibold leading-none text-forest">
            {PROJECT_INFO.priceFrom}
          </p>
        </div>

        <button
          type="button"
          onClick={onEnquireClick}
          tabIndex={visible ? 0 : -1}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-cream transition-colors hover:bg-forest-hover"
        >
          <span>Enquire Now</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
