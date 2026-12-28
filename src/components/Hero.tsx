import { ArrowDownRight, ArrowRight, Compass, MapPin, Ruler } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface HeroProps {
  onEnquireClick: () => void;
}

export function Hero({ onEnquireClick }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Project overview"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep pt-[68px] sm:pt-[72px]"
    >
      {/* Background Architectural Photograph */}
      <img
        src="/images/hero-plots.jpg"
        alt="Serene residential plotted development framed by lush forest-green trees at golden hour"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
        decoding="async"
      />

      {/* Restrained directional scrim for effortless editorial text legibility */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/92 via-forest-deep/55 to-forest-deep/35 lg:bg-gradient-to-r lg:from-forest-deep/92 lg:via-forest-deep/62 lg:to-forest-deep/20"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-8">
        <div className="my-auto max-w-2xl py-2 sm:py-4">
          {/* Eyebrow Label */}
          <div className="animate-fade-up mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-gold-light/40 bg-forest-deep/55 px-3.5 py-1 backdrop-blur-xs sm:mb-4 sm:px-4 sm:py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-light" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light sm:text-[11px]">
              Premium Residential Plots | Aliganj, Lucknow
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="animate-fade-up-delay-1 font-serif text-[2.4rem] font-medium leading-[1.06] tracking-[-0.02em] text-cream sm:text-[3.1rem] lg:text-[3.5rem] xl:text-[4.2rem]">
            Build Your Future.
            <br />
            <span className="italic text-gold-light">Own Your Space.</span>
          </h1>

          {/* Supporting Description */}
          <p className="animate-fade-up-delay-2 mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-cream/85 sm:mt-4 sm:text-[15.5px] xl:mt-5 xl:text-[1.0625rem]">
            Discover thoughtfully planned residential plots in Aliganj, Lucknow. Find the perfect
            space to build your dream home and invest in tomorrow.
          </p>

          {/* Price Indicator */}
          <div className="animate-fade-up-delay-2 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-l-2 border-gold-light pl-3.5 sm:mt-5 sm:pl-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-cream/70">
              Indicative Pricing
            </span>
            <p className="font-serif text-[1.45rem] font-semibold leading-tight text-cream sm:text-[1.7rem] xl:text-[1.9rem]">
              Plots Starting From{' '}
              <span className="text-gold-light">{PROJECT_INFO.priceFrom}</span>
            </p>
            <span className="text-[11px] text-cream/60">(Placeholder pricing)</span>
          </div>

          {/* Dual CTAs */}
          <div className="animate-fade-up-delay-3 mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-4 xl:mt-7">
            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-light px-7 py-3 text-sm font-semibold tracking-[0.03em] text-forest-deep transition-all duration-200 hover:bg-cream sm:min-w-[176px] xl:py-3.5"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 bg-forest-deep/35 px-7 py-3 text-sm font-medium tracking-[0.03em] text-cream transition-all duration-200 hover:border-cream hover:bg-cream/10 sm:min-w-[176px] xl:py-3.5"
            >
              <span>Explore Project</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Three Key Placeholder Trust / Highlight Indicators */}
        <div className="animate-fade-up-delay-3 mt-6 border-t border-cream/20 pt-4 sm:mt-8 sm:pt-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-8">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                <Ruler className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-cream/65">
                  Plot Sizes
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-medium leading-tight text-cream sm:text-xl">
                  {PROJECT_INFO.plotSizes}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3.5 sm:border-l sm:border-cream/15 sm:pl-6 lg:pl-8">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-cream/65">
                  Project Type
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-medium leading-tight text-cream sm:text-xl">
                  {PROJECT_INFO.projectType}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3.5 sm:border-l sm:border-cream/15 sm:pl-6 lg:pl-8">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-cream/65">
                  Location
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-medium leading-tight text-cream sm:text-xl">
                  {PROJECT_INFO.city}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
