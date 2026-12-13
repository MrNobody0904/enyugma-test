import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { FOOTER_COPY, NAV_LINKS, SITE_META } from '../../content/site';
import { SPONSOR_TIERS } from '../../content/sponsors';
import { POLICY_SUMMARIES } from '../../content/faq';
import { Mandala } from '../motifs/Mandala';
import { ScallopBorder } from '../motifs/ScallopBorder';
import { EnyugmaLogo } from '../ui/EnyugmaLogo';
import { Modal } from '../ui/Modal';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="relative bg-crimson text-cream border-t-[3px] border-charcoal overflow-hidden pb-20 md:pb-8">
      <ScallopBorder fill="#F5CB20" stroke="#25211F" dotColor="#D92F24" />

      {/* Decorative mandala band */}
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 opacity-20"
        aria-hidden="true"
      >
        <Mandala variant="procedural" strokeColor="#F5CB20" className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6">
        {/* Sponsor strip */}
        <div className="mb-10 border-[3px] border-charcoal bg-cream text-charcoal p-4 shadow-[6px_6px_0_var(--charcoal)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-crimson">
              PARTNERS & PATRONS (TBA)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {SPONSOR_TIERS.slice(0, 4).map((sp) => (
                <Link
                  key={sp.id}
                  to="/sponsors"
                  className="border-2 border-charcoal bg-mustard/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-charcoal hover:bg-mustard"
                >
                  {sp.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <EnyugmaLogo className="w-52" />
            <p className="mt-4 text-sm leading-relaxed text-cream/95 max-w-sm">
              {FOOTER_COPY.description}
            </p>
            <p className="mt-3 text-xs font-bold tracking-[0.16em] text-mustard uppercase">
              {SITE_META.datesDisplay} · {SITE_META.venueDisplay}
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl tracking-wider text-mustard uppercase mb-4">
              {FOOTER_COPY.quickLinksTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm font-bold tracking-wider uppercase">
              <li>
                <Link to="/" className="hover:text-mustard underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-mustard underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/register"
                  className="text-mustard hover:underline underline-offset-4"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div className="border-2 border-cream/40 bg-charcoal/50 p-4">
              <p className="text-xs leading-relaxed text-cream/90">{FOOTER_COPY.legalNote}</p>
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-4 inline-flex items-center gap-2 border-2 border-charcoal bg-mustard px-4 py-2 text-xs font-bold tracking-[0.16em] text-charcoal uppercase shadow-[3px_3px_0_var(--charcoal)] hover:bg-gold min-h-[44px]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {FOOTER_COPY.replayIntroLabel}
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="underline underline-offset-4 hover:text-mustard"
              >
                {FOOTER_COPY.privacyLabel}
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="underline underline-offset-4 hover:text-mustard"
              >
                {FOOTER_COPY.termsLabel}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t-2 border-cream/25 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-bold tracking-[0.16em] uppercase text-cream/85">
          <span>{FOOTER_COPY.copyright}</span>
          <span>{SITE_META.tagline}</span>
        </div>
      </div>

      <Modal
        open={policyModal !== null}
        onClose={() => setPolicyModal(null)}
        title={
          policyModal === 'privacy'
            ? FOOTER_COPY.privacyLabel
            : FOOTER_COPY.termsLabel
        }
      >
        <div className="space-y-4 text-sm text-charcoal">
          {POLICY_SUMMARIES.map((pol) => (
            <div key={pol.title} className="border-2 border-charcoal bg-cream p-3">
              <h4 className="font-display text-base uppercase text-crimson">{pol.title}</h4>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                {pol.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Modal>
    </footer>
  );
}
