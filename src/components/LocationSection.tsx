import {
  ExternalLink,
  GraduationCap,
  MapPin,
  Route,
  ShoppingBag,
  Stethoscope,
  TrainFront,
} from 'lucide-react';
import { NEARBY_LANDMARKS, PROJECT_INFO, type LandmarkItem } from '../data/projectData';
import { SectionHeading } from './SectionHeading';

function LandmarkIcon({ icon }: { icon: LandmarkItem['icon'] }) {
  const cls = 'h-4 w-4 text-forest';
  switch (icon) {
    case 'shopping-bag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'road':
      return <Route className={cls} aria-hidden="true" />;
    case 'train-front':
      return <TrainFront className={cls} aria-hidden="true" />;
  }
}

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
          {/* Narrative + Editable Placeholder Distances */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Location Advantage"
              title="Well Connected. Conveniently Located."
              description="Set in the established residential locality of Aliganj, Lucknow, Uttar Pradesh — positioned for practical access to everyday essentials and broader city corridors."
              titleId="location-heading"
            />

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-sand bg-limestone px-4 py-2 text-xs font-medium text-forest">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{PROJECT_INFO.fullAddress}</span>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-sand bg-ivory">
              <div className="flex items-center justify-between border-b border-sand bg-limestone/60 px-5 py-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                  Nearby Landmarks
                </span>
                <span className="text-[11px] text-slate-muted">Placeholder Distances</span>
              </div>

              <ul className="divide-y divide-sand/80">
                {NEARBY_LANDMARKS.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sage">
                        <LandmarkIcon icon={item.icon} />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-charcoal">{item.label}</p>
                        <p className="text-xs text-slate-muted">{item.category}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-sand bg-cream px-3 py-1 text-xs font-semibold tabular-nums text-forest">
                      {item.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-muted">
              Distances are editable placeholders pending final site survey and should not be
              treated as confirmed measurements.
            </p>
          </div>

          {/* Interactive Locality Map Container */}
          <div className="lg:col-span-7 lg:mb-12">
            <div
              className="overflow-hidden rounded-2xl border border-sand bg-ivory"
              style={{ boxShadow: 'var(--shadow-editorial)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand bg-forest px-5 py-4 text-cream">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-gold-light" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Locality Map — Aliganj, Lucknow
                  </span>
                </div>
                <a
                  href={PROJECT_INFO.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-light transition-colors hover:text-cream"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative aspect-[4/3] w-full bg-limestone sm:aspect-[16/11]">
                <iframe
                  title="General locality map of Aliganj, Lucknow, Uttar Pradesh"
                  src={PROJECT_INFO.mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col gap-1 border-t border-sand bg-cream/80 px-5 py-3.5 text-xs text-slate-muted sm:flex-row sm:items-center sm:justify-between">
                <span>General locality reference only — not an exact plot pin.</span>
                <span className="font-medium text-forest">
                  Exact location shared on enquiry
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
