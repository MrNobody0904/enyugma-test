import { Calendar, MapPin } from 'lucide-react';
import { RETRO_SIGNAGE, SITE_META } from '../../content/site';
import { Mandala } from '../motifs/Mandala';
import { Starburst } from '../motifs/Starburst';
import { MarqueeRibbon } from '../motifs/MarqueeRibbon';
import { HindiPosterWatermark, SunburstRaysBg } from '../motifs/RetroBgLayers';
import { EnyugmaLogo } from '../ui/EnyugmaLogo';
import { FlipCountdown } from '../ui/FlipCountdown';
import { PosterButton } from '../ui/PosterButton';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="poster-crease relative overflow-hidden bg-red text-cream border-b-[3px] border-charcoal"
    >
      {/* Slowly rotating vintage poster sunburst rays */}
      <SunburstRaysBg color="#8F1514" opacity={0.22} />

      {/* Drifting oversized Hindi screen-print watermark */}
      <HindiPosterWatermark text={RETRO_SIGNAGE.heroWatermarkHi} tone="on-red" className="top-6" />
      {/* Background artwork mandala + procedural parallax mandala */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55"
        aria-hidden="true"
      >
        <Mandala
          variant="artwork"
          priority
          className="h-[130%] w-[130%] max-w-none"
          opacity={0.75}
        />
      </div>

      <div
        data-parallax-mandala
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] sm:h-[920px] sm:w-[920px] opacity-40"
        aria-hidden="true"
      >
        <Mandala variant="procedural" strokeColor="#8F1514" className="h-full w-full" />
      </div>

      {/* Starburst behind logo */}
      <div
        className="pointer-events-none absolute left-1/2 top-[34%] sm:top-[38%] -translate-x-1/2 -translate-y-1/2 opacity-20"
        aria-hidden="true"
      >
        <Starburst className="h-[340px] w-[340px] sm:h-[620px] sm:w-[620px]" showTicks={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 sm:pt-12 sm:pb-14 flex flex-col items-center text-center">
        {/* Presenter badge */}
        <div className="mb-5 inline-flex items-center gap-2 border-[3px] border-charcoal bg-cream px-4 py-1.5 text-xs font-bold tracking-[0.22em] text-charcoal uppercase shadow-[4px_4px_0_var(--crimson)]">
          <span>{SITE_META.presenterTag}</span>
          <span className="text-crimson">·</span>
          <span>{SITE_META.edition}</span>
        </div>

        {/* Accessible Hero Heading (visually paired with extracted ENYUGMA logo artwork) */}
        <h1
          id="hero-heading"
          tabIndex={-1}
          className="sr-only"
        >
          {SITE_META.name} — {SITE_META.tagline}
        </h1>

        <div className="w-full max-w-[330px] sm:max-w-[600px] lg:max-w-[820px] mx-auto my-2">
          <EnyugmaLogo priority className="w-full" />
        </div>

        {/* Tagline flanked by printed cream rules */}
        <div className="mt-4 flex items-center justify-center gap-4 w-full max-w-3xl">
          <span className="hidden sm:block h-[2px] flex-1 bg-cream/80" aria-hidden="true" />
          <p className="font-sans text-base sm:text-2xl font-semibold tracking-[0.22em] sm:tracking-[0.32em] text-cream uppercase">
            {SITE_META.tagline}
          </p>
          <span className="hidden sm:block h-[2px] flex-1 bg-cream/80" aria-hidden="true" />
        </div>

        {/* Date, venue, city TBA pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 border-[3px] border-charcoal bg-crimson px-4 py-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-cream uppercase shadow-[4px_4px_0_var(--charcoal)]">
            <Calendar className="h-4 w-4 text-mustard" aria-hidden="true" />
            {SITE_META.datesDisplay}
          </span>
          <span className="inline-flex items-center gap-2 border-[3px] border-charcoal bg-crimson px-4 py-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-cream uppercase shadow-[4px_4px_0_var(--charcoal)]">
            <MapPin className="h-4 w-4 text-mustard" aria-hidden="true" />
            {SITE_META.venueDisplay} · {SITE_META.cityDisplay}
          </span>
        </div>

        {/* Retro Flip-board Countdown */}
        <div className="mt-8">
          <FlipCountdown />
        </div>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <PosterButton to="/register" variant="mustard" size="lg">
            {SITE_META.heroCtas.primary}
          </PosterButton>
          <PosterButton to="/events" variant="cream" size="lg">
            {SITE_META.heroCtas.secondary}
          </PosterButton>
        </div>
      </div>

      <MarqueeRibbon items={SITE_META.marqueeEvents} />
    </section>
  );
}
