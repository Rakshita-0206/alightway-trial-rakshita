import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/projectData';
import { SectionHeading } from './SectionHeading';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-sand/80 bg-limestone py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Visual Gallery"
            title="Envision Your Living Environment"
            description="A curated preview of conceptual residential plots, green parks, internal avenues, and architectural inspiration."
            titleId="gallery-heading"
          />

          <p className="text-xs italic text-slate-muted sm:max-w-[230px] sm:text-right">
            All images are illustrative placeholders and do not depict confirmed project
            infrastructure.
          </p>
        </div>

        {/* Responsive Editorial Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-sand bg-ivory transition-all duration-300 hover:-translate-y-1 hover:border-gold/55"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-offset-[-2px]"
                aria-label={`View larger image: ${item.category}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-sage">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <span
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep/75 text-cream opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="p-5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {item.category}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.category} preview`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/92 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-cream/20 bg-charcoal shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-forest-deep/80 text-cream transition-colors hover:bg-forest"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative bg-black">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                  )
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-forest-deep/75 text-cream transition-colors hover:bg-forest"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-forest-deep/75 text-cream transition-colors hover:bg-forest"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1 bg-forest-deep px-5 py-4 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  {activeItem.category}
                </p>
                <p className="mt-0.5 text-sm text-cream/85">{activeItem.caption}</p>
              </div>
              <span className="shrink-0 text-xs tabular-nums text-cream/60">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
