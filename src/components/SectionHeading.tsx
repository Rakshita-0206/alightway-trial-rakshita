interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  titleId,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-4 flex items-center gap-3 ${isCenter ? 'justify-center' : 'justify-start'}`}
      >
        <span
          className={`h-px w-8 ${isDark ? 'bg-gold-light/80' : 'bg-gold'}`}
          aria-hidden="true"
        />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
            isDark ? 'text-gold-light' : 'text-gold'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && (
          <span
            className={`h-px w-8 ${isDark ? 'bg-gold-light/80' : 'bg-gold'}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        id={titleId}
        className={`font-serif text-[2rem] font-medium leading-[1.15] tracking-[-0.015em] sm:text-[2.5rem] lg:text-[2.85rem] ${
          isDark ? 'text-cream' : 'text-forest'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[15px] leading-relaxed sm:text-base ${
            isDark ? 'text-cream/80' : 'text-slate-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
