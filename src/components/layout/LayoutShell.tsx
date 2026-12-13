import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Calendar, MessageCircle, Ticket, Trophy } from 'lucide-react';
import { FOOTER_COPY, MOBILE_BAR_LINKS } from '../../content/site';
import { useMotionEffects } from '../../lib/useMotionEffects';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { RouteTransition } from './RouteTransition';

interface LayoutShellProps {
  children: ReactNode;
  introActive: boolean;
  onReplayIntro: () => void;
}

export function LayoutShell({ children, introActive, onReplayIntro }: LayoutShellProps) {
  const { pathname } = useLocation();
  const [showTop, setShowTop] = useState(false);

  useMotionEffects(pathname, introActive);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const rule = document.getElementById('scroll-progress-rule');
      if (rule) {
        rule.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-red text-charcoal">
      {/* Static paper grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        <RouteTransition>{children}</RouteTransition>
      </main>

      <Footer onReplayIntro={onReplayIntro} />

      {/* Floating Help / WhatsApp button + Back to Top */}
      <div className="fixed right-4 bottom-20 md:bottom-6 z-40 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border-[3px] border-charcoal bg-cream px-3 py-2 text-xs font-bold tracking-widest text-charcoal uppercase shadow-[4px_4px_0_var(--crimson)] hover:bg-mustard min-h-[44px]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{FOOTER_COPY.backToTopLabel}</span>
          </button>
        )}

        <Link
          to="/contact"
          aria-label="Help & WhatsApp Community"
          className="inline-flex items-center gap-2 border-[3px] border-charcoal bg-mustard px-3.5 py-2.5 text-xs font-bold tracking-wider text-charcoal uppercase shadow-[4px_4px_0_var(--crimson)] hover:bg-gold min-h-[44px]"
        >
          <MessageCircle className="h-4 w-4 text-crimson" aria-hidden="true" />
          <span className="hidden sm:inline">{FOOTER_COPY.floatingHelpLabel}</span>
        </Link>
      </div>

      {/* Mobile bottom action bar */}
      <nav
        aria-label="Quick mobile actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-3 border-t-[3px] border-charcoal bg-charcoal text-cream"
      >
        {MOBILE_BAR_LINKS.map((item, idx) => {
          const Icon = idx === 0 ? Trophy : idx === 1 ? Calendar : Ticket;
          const isRegister = item.to === '/register';
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold uppercase tracking-[0.14em] border-r border-cream/20 last:border-r-0 min-h-[50px] ${
                isRegister
                  ? 'bg-mustard text-charcoal'
                  : 'bg-charcoal text-cream hover:text-mustard'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
