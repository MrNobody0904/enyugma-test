import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../lib/motion';

interface RouteTransitionProps {
  children: ReactNode;
}

export function RouteTransition({ children }: RouteTransitionProps) {
  const { pathname } = useLocation();
  const wipeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    window.scrollTo(0, 0);
    if (prefersReducedMotion()) return;

    const wipe = wipeRef.current;
    const content = contentRef.current;
    if (!wipe || !content) return;

    wipe.style.display = 'block';
    const wipeAnim = wipe.animate(
      [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }],
      {
        duration: 520,
        easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
        fill: 'forwards',
      },
    );

    const contentAnim = content.animate(
      [
        { opacity: 0.3, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 420,
        delay: 60,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      },
    );

    wipeAnim.onfinish = () => {
      wipe.style.display = 'none';
    };

    return () => {
      wipeAnim.cancel();
      contentAnim.cancel();
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="fixed inset-0 z-[95] hidden origin-bottom bg-crimson border-b-[6px] border-mustard pointer-events-none"
      />
      <div ref={contentRef}>{children}</div>
    </>
  );
}
