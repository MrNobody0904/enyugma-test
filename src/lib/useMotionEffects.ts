import { useEffect } from 'react';
import { isLowPowerDevice, prefersReducedMotion } from './motion';

export function useMotionEffects(routeKey: string, paused: boolean) {
  useEffect(() => {
    if (paused) return;

    const reduced = prefersReducedMotion();
    const lowPower = isLowPowerDevice();

    if (reduced) {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    // Lazy-load GSAP, ScrollTrigger, and Lenis after Intro completes so initial JS & main-thread TBT stay tiny
    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(
      ([gsapMod, stMod, lenisMod]) => {
        if (cancelled) return;
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        const Lenis = lenisMod.default;

        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
          duration: 1.05,
          smoothWheel: true,
          touchMultiplier: 1.4,
        });

        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('[data-reveal="section"]').forEach((section) => {
            gsap.fromTo(
              section,
              { opacity: 0.85, y: 26 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: 'expo.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 88%',
                  once: true,
                },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>('[data-reveal="title"]').forEach((heading) => {
            const chars = heading.querySelectorAll<HTMLElement>('[data-char]');
            gsap.fromTo(
              heading,
              { '--shadow-x': '0px', '--shadow-y': '0px' },
              {
                '--shadow-x': '5px',
                '--shadow-y': '5px',
                duration: 0.65,
                ease: 'expo.out',
                scrollTrigger: {
                  trigger: heading,
                  start: 'top 90%',
                  once: true,
                },
              },
            );
            if (chars.length > 0) {
              gsap.fromTo(
                chars,
                { y: -14, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.45,
                  stagger: 0.018,
                  ease: 'back.out(1.4)',
                  clearProps: 'transform',
                  scrollTrigger: {
                    trigger: heading,
                    start: 'top 90%',
                    once: true,
                  },
                },
              );
            }
          });

          if (!lowPower) {
            gsap.utils.toArray<HTMLElement>('[data-parallax-mandala]').forEach((mandala) => {
              gsap.to(mandala, {
                rotation: 42,
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                  trigger: mandala.parentElement || mandala,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              });
            });
          }
        });

        cleanupFn = () => {
          ctx.revert();
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [routeKey, paused]);
}
