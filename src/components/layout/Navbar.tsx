import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../../content/site';
import { EnyugmaLogo } from '../ui/EnyugmaLogo';
import { PosterButton } from '../ui/PosterButton';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-charcoal bg-red">
      {/* Printed-rule scroll progress bar */}
      <div className="h-1.5 w-full bg-crimson" aria-hidden="true">
        <div
          id="scroll-progress-rule"
          className="h-full bg-mustard origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Announcement ticker */}
      <div className="marquee-wrapper border-b-2 border-charcoal bg-charcoal text-cream py-1.5 overflow-hidden text-xs font-bold tracking-[0.18em] uppercase">
        <div className="animate-marquee gap-10">
          {[...SITE_META.tickerItems, ...SITE_META.tickerItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="h-2 w-2 bg-mustard rotate-45 inline-block" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main sticky nav */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6"
      >
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-mustard"
          aria-label="ENYUGMA Home"
        >
          <EnyugmaLogo className="w-[126px] sm:w-[148px]" />
        </Link>

        <ul className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `px-2 py-1 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-mustard text-charcoal border-2 border-charcoal shadow-[2px_2px_0_var(--crimson)]'
                      : 'text-cream hover:text-mustard'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <PosterButton to="/register" variant="mustard" size="sm" className="hidden sm:inline-flex">
            {SITE_META.heroCtas.primary}
          </PosterButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center border-2 border-charcoal bg-cream text-charcoal p-2 min-h-[44px] min-w-[44px] shadow-[3px_3px_0_var(--crimson)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t-[3px] border-charcoal paper-surface px-4 py-4"
        >
          <ul className="grid grid-cols-2 gap-2.5">
            <li>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block border-2 border-charcoal bg-cream px-3 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-charcoal"
              >
                Home
              </Link>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="block border-2 border-charcoal bg-cream px-3 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-charcoal hover:bg-mustard"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <PosterButton
              to="/register"
              variant="mustard"
              size="md"
              className="w-full"
            >
              {SITE_META.heroCtas.primary}
            </PosterButton>
          </div>
        </div>
      )}
    </header>
  );
}
