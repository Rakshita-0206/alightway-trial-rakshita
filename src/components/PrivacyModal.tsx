import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-sand bg-cream p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sand bg-ivory text-forest transition-colors hover:bg-limestone"
          aria-label="Close privacy policy dialog"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          Placeholder Policy
        </p>
        <h2
          id="privacy-modal-title"
          className="mt-2 font-serif text-3xl font-medium text-forest"
        >
          Privacy Policy
        </h2>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-muted">
          <p>
            This is a placeholder privacy policy for {PROJECT_INFO.brandName} ({PROJECT_INFO.fullAddress}).
            Replace this text with your legal team’s finalized policy before running live marketing
            campaigns.
          </p>
          <p>
            <strong className="text-charcoal">Information Collected:</strong> When you submit an
            enquiry, we collect your full name, mobile number, preferred budget range, consent
            confirmation, and optional campaign attribution parameters (
            <code>utm_source</code>, <code>utm_campaign</code>, <code>utm_content</code>, and{' '}
            <code>fbclid</code>) from the landing page URL.
          </p>
          <p>
            <strong className="text-charcoal">Purpose of Use:</strong> Submitted details are used
            solely to respond to your residential plot enquiry and understand which campaign
            introduced you to this page.
          </p>
          <p>
            <strong className="text-charcoal">Session Storage:</strong> Attribution query
            parameters are temporarily persisted in your browser’s <code>sessionStorage</code> so
            they remain associated with your enquiry while you browse sections of this page.
          </p>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-hover"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
