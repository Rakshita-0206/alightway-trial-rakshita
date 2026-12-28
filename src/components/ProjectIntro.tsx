import { ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

interface ProjectIntroProps {
  onEnquireClick: () => void;
}

const INTRO_POINTS = [
  'Freedom to design your residence around your family’s routines and aesthetic.',
  'Positioned in Aliganj, an established residential locality of Lucknow.',
  'Placeholder concept overview — verified specs shared upon direct enquiry.',
];

export function ProjectIntro({ onEnquireClick }: ProjectIntroProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                className="overflow-hidden rounded-2xl border border-sand bg-limestone"
                style={{ boxShadow: 'var(--shadow-editorial)' }}
              >
                <img
                  src="/images/intro-walkway.jpg"
                  alt="Sunlit tree-lined sandstone walkway inside a calm residential plotted community"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Subtle architectural caption card — clean, understated */}
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-sand pt-3.5 text-xs text-slate-muted">
                <span className="font-medium uppercase tracking-[0.14em] text-forest">
                  Concept Preview
                </span>
                <span>Representational image for illustration only</span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About The Project"
              title="A Place to Call Your Own"
              titleId="about-heading"
            />

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-slate-muted">
              <p>
                Owning a residential plot offers something rare in modern city living: complete
                creative control over the home you choose to build. Rather than compromising on
                fixed floor plans, a plot gives your family the space to plan architecture, natural
                light, gardens, and future expansions on your own timeline.
              </p>
              <p>
                Conceived as a calm plotted development in Aliganj, Lucknow, Aliganj Greens brings
                together the appeal of a well-connected residential address with the enduring
                value of land ownership. Every detail on this preview page serves as an early
                placeholder overview while final project documentation is prepared.
              </p>
            </div>

            <ul className="mt-7 space-y-3 border-t border-sand pt-6">
              {INTRO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-charcoal">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
                    <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold tracking-[0.03em] text-cream transition-all duration-200 hover:bg-forest-hover"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#highlights"
                className="text-sm font-semibold text-forest underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
              >
                View Proposed Highlights
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
