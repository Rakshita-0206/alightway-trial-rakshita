import { ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onEnquireClick: () => void;
}

export function FinalCTA({ onEnquireClick }: FinalCTAProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative isolate overflow-hidden bg-forest-deep py-24 sm:py-28 lg:py-36"
    >
      <img
        src="/images/final-cta-dusk.jpg"
        alt="Twilight view of a calm residential enclave avenue lined with green lawns and subtle pathway lights"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0 -z-10 bg-forest-deep/72"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold-light/80" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
            Aliganj, Lucknow
          </span>
          <span className="h-px w-8 bg-gold-light/80" aria-hidden="true" />
        </div>

        <h2
          id="final-cta-heading"
          className="font-serif text-[2.35rem] font-medium leading-[1.1] tracking-[-0.015em] text-cream sm:text-[3.1rem] lg:text-[3.6rem]"
        >
          Your Dream Home Starts With the Right Plot.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-cream/85 sm:text-base">
          Connect with our team to explore residential plot options in Aliganj, Lucknow.
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={onEnquireClick}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-light px-9 py-4 text-sm font-semibold tracking-[0.04em] text-forest-deep transition-all duration-200 hover:bg-cream"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
