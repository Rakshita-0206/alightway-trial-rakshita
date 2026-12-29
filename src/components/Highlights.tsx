import {
  Compass,
  Info,
  Layers,
  MapPin,
  Route,
  Trees,
  TrendingUp,
} from 'lucide-react';
import { HIGHLIGHTS, type HighlightItem } from '../data/projectData';
import { SectionHeading } from './SectionHeading';

function HighlightIcon({ icon }: { icon: HighlightItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-forest transition-colors duration-300 group-hover:text-gold-light';
  switch (icon) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'route':
      return <Route className={iconClass} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={iconClass} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
}

export function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="border-y border-sand/80 bg-limestone py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Project Highlights"
            title="Everything You Need to Build Your Future"
            description="An overview of proposed features and conceptual considerations for this plotted residential development in Aliganj, Lucknow."
            titleId="highlights-heading"
          />

          <p className="inline-flex max-w-xs items-start gap-2 rounded-xl border border-sand bg-ivory/80 px-4 py-3 text-xs leading-relaxed text-slate-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>
              All highlights below are proposed or placeholder features and remain subject to final
              project confirmation.
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col rounded-2xl border border-sand bg-ivory p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/55"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage transition-colors duration-300 group-hover:bg-forest">
                  <HighlightIcon icon={item.icon} />
                </div>
                <span className="rounded-full border border-sand bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-muted">
                  {item.statusTag}
                </span>
              </div>

              <h3 className="font-serif text-[1.45rem] font-semibold leading-snug text-forest">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {item.description}
              </p>

              <div
                className="mt-6 h-px w-10 bg-gold/40 transition-all duration-300 group-hover:w-20 group-hover:bg-gold"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
