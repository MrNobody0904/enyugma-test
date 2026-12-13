import { Fragment } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitleHi: string;
  tone?: 'on-red' | 'on-cream' | 'on-crimson';
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitleHi,
  tone = 'on-red',
  align = 'left',
  id,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const eyebrowTone =
    tone === 'on-cream'
      ? 'bg-crimson text-cream border-charcoal'
      : 'bg-mustard text-charcoal border-charcoal';
  const titleTone =
    tone === 'on-cream'
      ? 'text-charcoal section-title-ink'
      : tone === 'on-crimson'
        ? 'text-mustard section-title-ink-charcoal'
        : 'text-cream section-title-ink';
  const subTone =
    tone === 'on-cream' ? 'text-crimson' : tone === 'on-crimson' ? 'text-cream' : 'text-mustard';

  return (
    <header className={`flex flex-col gap-2.5 mb-8 sm:mb-10 ${alignClass}`}>
      <span
        className={`inline-block border-2 px-3 py-1 text-xs font-bold tracking-[0.2em] uppercase shadow-[3px_3px_0_var(--charcoal)] ${eyebrowTone}`}
      >
        {eyebrow}
      </span>
      <h2
        id={id}
        data-reveal="title"
        aria-label={title}
        className={`font-display text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[0.06em] uppercase ${titleTone}`}
      >
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {title.split(' ').map((word, wIdx, words) => (
            <Fragment key={`${word}-${wIdx}`}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, cIdx) => (
                  <span key={`${ch}-${cIdx}`} data-char className="inline-block">
                    {ch}
                  </span>
                ))}
              </span>
              {wIdx < words.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
        </span>
      </h2>
      <p className={`font-hindi text-base sm:text-xl font-medium tracking-wide ${subTone}`} lang="hi">
        {subtitleHi}
      </p>
    </header>
  );
}
