import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INTRO_COPY } from '../../content/site';
import { prefersReducedMotion } from '../../lib/motion';
import { ShardShatter } from './ShardShatter';

interface IntroProps {
  forceFull?: boolean;
  onFinish: () => void;
}

const SESSION_KEY = 'enyugma_intro_seen';

// Exact math helpers from reference ENYUGMA___Opening_Sequence.html
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const progress = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);
const easeBackOut = (x: number) => {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const DIRS: Array<[number, number, number]> = [
  [-300, 140, -8],
  [40, -300, 6],
  [-40, 300, -5],
  [300, -120, 9],
];

const RINGS = [90, 150, 230, 310, 390, 470];
const PETAL_LAYERS: Array<[number, number, number]> = [
  [12, 150, 34],
  [16, 230, 42],
  [20, 310, 46],
  [24, 390, 50],
];

const BURST_POINTS = Array.from({ length: 56 }, (_, i) => {
  const r = i % 2 ? 250 : i % 4 === 0 ? 470 : 400;
  const an = (i * Math.PI) / 28;
  return `${(Math.cos(an) * r).toFixed(1)},${(Math.sin(an) * r).toFixed(1)}`;
}).join(' ');

const BURST_TICKS = Array.from({ length: 48 }, (_, i) => {
  const an = (i * Math.PI) / 24;
  const r1 = i % 2 ? 420 : 455;
  const len = i % 2 ? 26 : 44;
  return {
    x1: Math.cos(an) * r1,
    y1: Math.sin(an) * r1,
    x2: Math.cos(an) * (r1 + len),
    y2: Math.sin(an) * (r1 + len),
  };
});

export default function Intro({ forceFull = false, onFinish }: IntroProps) {
  const basePath = import.meta.env.BASE_URL || '/';
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const isRepeatVisit = useMemo(() => {
    if (forceFull) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }, [forceFull]);

  const [loadProgress, setLoadProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false,
  );
  const [stageScale, setStageScale] = useState(1);
  const [showSkip, setShowSkip] = useState(false);
  const [showEnter, setShowEnter] = useState(reducedMotion);
  const [shattering, setShattering] = useState(false);

  const camRef = useRef<HTMLDivElement>(null);
  const texRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const mandRef = useRef<SVGSVGElement>(null);
  const burstRef = useRef<SVGSVGElement>(null);
  const ticksRef = useRef<SVGGElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const presRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const r1Ref = useRef<HTMLDivElement>(null);
  const r2Ref = useRef<HTMLDivElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);

  const mandPathRefs = useRef<Array<{ el: SVGGeometryElement; a: number }>>([]);
  const groupRefs = useRef<Array<{ g: HTMLDivElement | null; sh: HTMLImageElement | null; ye: HTMLImageElement | null }>>([
    { g: null, sh: null, ye: null },
    { g: null, sh: null, ye: null },
    { g: null, sh: null, ye: null },
    { g: null, sh: null, ye: null },
  ]);

  const completedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Preload intro assets (uses smaller 960w tex-sm on portrait mobile to stay lightweight on 4G)
  useEffect(() => {
    const texSrc =
      typeof window !== 'undefined' && window.innerHeight > window.innerWidth
        ? `${basePath}assets/intro/tex-sm.webp`
        : `${basePath}assets/intro/tex.webp`;

    const assetUrls = [
      texSrc,
      `${basePath}assets/intro/g0-sh.webp`,
      `${basePath}assets/intro/g0-ye.webp`,
      `${basePath}assets/intro/g1-sh.webp`,
      `${basePath}assets/intro/g1-ye.webp`,
      `${basePath}assets/intro/g2-sh.webp`,
      `${basePath}assets/intro/g2-ye.webp`,
      `${basePath}assets/intro/g3-sh.webp`,
      `${basePath}assets/intro/g3-ye.webp`,
    ];

    let loaded = 0;
    let cancelled = false;

    const bump = () => {
      if (cancelled) return;
      loaded += 1;
      setLoadProgress(Math.round((loaded / assetUrls.length) * 100));
      if (loaded >= assetUrls.length) {
        Promise.resolve(document.fonts?.ready).then(() => {
          if (!cancelled) setAssetsReady(true);
        });
      }
    };

    assetUrls.forEach((src) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [basePath]);

  // Responsive viewport sizing (Landscape exact 1920x1080 stage; Portrait 92vw centered logo + full-height mandala)
  useEffect(() => {
    const updateSize = () => {
      const portrait = window.innerHeight > window.innerWidth;
      setIsPortrait(portrait);
      if (!portrait) {
        setStageScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
      } else {
        setStageScale(1);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const drawAtTime = useCallback(
    (t: number, portraitMode: boolean) => {
      if (t <= 3.3 || t === 6) {
        if (darkRef.current) {
          darkRef.current.style.opacity = (0.6 * (1 - easeInOutCubic(progress(t, 0.2, 3.2)))).toFixed(3);
        }
      }

      if (texRef.current) {
        if (t <= 2.55 || t === 6) {
          const rv = easeOutQuart(progress(t, 0.9, 2.4));
          const R = rv * (portraitMode ? 900 : 1500);
          const mask = `radial-gradient(circle at 50% 50%, #000 ${R}px, transparent ${R + 260 * rv + 1}px)`;
          texRef.current.style.webkitMaskImage = mask;
          texRef.current.style.maskImage = mask;
        }
        texRef.current.style.transform = `scale(${1.05 + 0.08 * easeInOutCubic(progress(t, 3.4, 6))}) translate(${-12 * progress(t, 0, 6)}px, 0)`;
      }

      if ((t >= 0.95 && t <= 2.95) || t === 0 || t === 6) {
        mandPathRefs.current.forEach((p) => {
          const x = progress(t, 1 + p.a, 2.2 + p.a * 0.8);
          p.el.setAttribute('stroke-dashoffset', (1 - easeInOutCubic(x)).toFixed(4));
        });
      }

      if (mandRef.current) {
        const ms = 0.7 + 0.3 * easeOutQuart(progress(t, 1, 2.4)) + 0.14 * easeInOutCubic(progress(t, 3.5, 4.6));
        mandRef.current.style.transform = `rotate(${t * 7}deg) scale(${ms})`;
        mandRef.current.style.opacity = (
          0.85 *
          progress(t, 1, 1.5) *
          (1 - 0.55 * progress(t, 3.4, 4.4))
        ).toFixed(3);
      }

      // Scene 3: 4 letter groups assembling (2.0s to 3.5s)
      const moveScale = portraitMode ? 0.35 : 1;
      if ((t >= 1.95 && t <= 3.75) || t === 0 || t === 6) {
        groupRefs.current.forEach((o, i) => {
          if (!o.g || !o.ye || !o.sh) return;
          const s0 = 2 + i * 0.26;
          const p = progress(t, s0, s0 + 0.85);
          const e = easeBackOut(p);
          const d = DIRS[i];
          const x = d[0] * moveScale * (1 - e);
          const y = d[1] * moveScale * (1 - e);
          const rot = d[2] * (1 - e);

          o.ye.style.opacity = String(clamp01(p * 2.2));
          o.g.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;

          const q = easeOutQuart(progress(t, 2.9 + i * 0.14, 3.55 + i * 0.14));
          o.sh.style.opacity = String(clamp01(q * 3));
          o.sh.style.transform = `translate(${18 * moveScale * (1 - q)}px, ${-20 * moveScale * (1 - q)}px)`;
          o.ye.style.filter = p < 1 ? `brightness(${1.25 - 0.25 * p})` : '';
        });
      }

      // Scene 4: Grand reveal burst + camera shake (3.5s to 4.5s)
      if ((t >= 3.4 && t <= 4.85) || t === 0 || t === 6) {
        const ip = progress(t, 3.55, 4.1);
        const sc = 1 + 0.07 * Math.pow(1 - ip, 2) * (ip > 0 ? 1 : 0);
        const sk = t > 3.55 && t < 4.4 ? Math.pow(1 - progress(t, 3.55, 4.4), 2) : 0;
        const shx = Math.sin(t * 95) * 9 * moveScale * sk;
        const shy = Math.cos(t * 80) * 7 * moveScale * sk;
        if (logoRef.current) {
          logoRef.current.style.transform = `scale(${sc})`;
        }
        const cs = 1.07 - 0.07 * easeInOutCubic(progress(t, 0, 6));
        if (camRef.current) {
          camRef.current.style.transform = `translate(${shx}px, ${shy}px) scale(${cs})`;
        }

        const bp = easeOutQuart(progress(t, 3.45, 4.3));
        const bo = progress(t, 3.45, 3.7) * (1 - 0.45 * progress(t, 3.9, 4.8));
        if (burstRef.current) {
          burstRef.current.style.opacity = (bo * 0.55).toFixed(3);
          burstRef.current.style.transform = `scale(${0.3 + 0.8 * bp}) rotate(${t * 2}deg)`;
        }
        if (ticksRef.current) {
          ticksRef.current.setAttribute(
            'opacity',
            (progress(t, 3.55, 3.8) * (1 - progress(t, 4.1, 4.8))).toFixed(3),
          );
        }
      }

      // Scene 5: Presenter, Tagline & flanking rules (4.5s to 6.0s) — transform/opacity only (zero per-frame letterSpacing reflow)
      if (t >= 4.45 || t === 0 || t === 6) {
        const tp = easeOutQuart(progress(t, 4.5, 5.3));
        if (presRef.current) {
          presRef.current.style.opacity = String(tp);
          presRef.current.style.transform = `translateY(${-12 * (1 - tp)}px)`;
        }
        if (tagRef.current) {
          tagRef.current.style.opacity = String(tp);
          tagRef.current.style.transform = `translateY(${18 * (1 - tp)}px) scaleX(${1.08 - 0.08 * tp})`;
        }
        const rx = String(easeOutQuart(progress(t, 4.8, 5.6)));
        if (r1Ref.current) {
          r1Ref.current.style.transform = `scaleX(${rx})`;
        }
        if (r2Ref.current) {
          r2Ref.current.style.transform = `scaleX(${rx})`;
        }
      }
    },
    [],
  );

  // Build mandala path list once SVG renders
  useEffect(() => {
    if (!mandRef.current) return;
    const nodes = Array.from(mandRef.current.querySelectorAll<SVGGeometryElement>('[data-mpath]'));
    mandPathRefs.current = nodes.map((el) => ({
      el,
      a: Number(el.getAttribute('data-a') || '0'),
    }));
  }, []);

  // Playback loop
  useEffect(() => {
    if (!assetsReady) return;

    if (reducedMotion) {
      drawAtTime(6, isPortrait);
      if (!completedRef.current) {
        completedRef.current = true;
        setShowEnter(true);
        window.dispatchEvent(new CustomEvent('enyugma:complete'));
      }
      return;
    }

    const speedMultiplier = isRepeatVisit ? 4 : 1; // 1.5s condensed playback on session revisit
    let t0: number | null = null;
    let skipShown = false;

    const tick = (now: number) => {
      if (t0 === null) t0 = now;
      const elapsedReal = (now - t0) / 1000;
      const t = Math.min(6, elapsedReal * speedMultiplier);

      if (!skipShown && elapsedReal >= 1) {
        skipShown = true;
        setShowSkip(true);
      }

      drawAtTime(t, isPortrait);

      if (t >= 6) {
        if (!completedRef.current) {
          completedRef.current = true;
          setShowEnter(true);
          setShowSkip(false);
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          window.dispatchEvent(new CustomEvent('enyugma:complete'));
        }
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    drawAtTime(0, isPortrait);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [assetsReady, reducedMotion, isRepeatVisit, isPortrait, drawAtTime]);

  // Focus ENTER once visible
  useEffect(() => {
    if (showEnter && !shattering) {
      enterBtnRef.current?.focus();
    }
  }, [showEnter, shattering]);

  const handleEnter = useCallback(() => {
    if (shattering) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    if (!completedRef.current) {
      completedRef.current = true;
      window.dispatchEvent(new CustomEvent('enyugma:complete'));
    }
    window.dispatchEvent(new CustomEvent('enyugma:enter'));
    setShattering(true);
  }, [shattering]);

  const handleSkip = useCallback(() => {
    handleEnter();
  }, [handleEnter]);

  // Landscape reference geometry: W0=1494, H0=488, LS=1500/W0, LH=H0*LS
  const LH = (488 * 1500) / 1494;
  const logoTopLandscape = 470 - LH / 2;

  return (
    <>
      {!shattering && (
        <div
          className="fixed inset-0 z-[110] bg-charcoal overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="ENYUGMA Opening Sequence"
        >
          {/* Minimal printed-style loader (red screen + thin cream progress rule, zero spinners) */}
          {!assetsReady && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-red px-8">
              <p className="mb-4 font-sans text-xs font-bold tracking-[0.28em] text-cream uppercase">
                {INTRO_COPY.loaderLabel}
              </p>
              <div className="h-[3px] w-full max-w-xs bg-crimson overflow-hidden">
                <div
                  className="h-full bg-cream transition-[width] duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Stage: Exact 1920x1080 in Landscape; 100vw x 100dvh in Portrait */}
          <div
            className="absolute overflow-hidden bg-red"
            style={
              isPortrait
                ? { inset: 0, width: '100vw', height: '100dvh' }
                : {
                    left: '50%',
                    top: '50%',
                    width: '1920px',
                    height: '1080px',
                    transform: `translate(-50%, -50%) scale(${stageScale})`,
                    transformOrigin: '50% 50%',
                  }
            }
          >
            <div ref={camRef} className="absolute inset-0 origin-center">
              <div className="absolute inset-0 bg-red" />

              {/* Extracted tex mandala artwork */}
              <div
                ref={texRef}
                className="absolute inset-0 bg-center bg-cover bg-no-repeat"
                style={{
                  backgroundImage: `url(${basePath}assets/intro/${isPortrait ? 'tex-sm.webp' : 'tex.webp'})`,
                }}
              />

              {/* Procedural line-drawn mandala */}
              <svg
                ref={mandRef}
                viewBox="-500 -500 1000 1000"
                className="overflow-visible pointer-events-none"
                style={
                  isPortrait
                    ? {
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: '100dvh',
                        height: '100dvh',
                        marginLeft: '-50dvh',
                        marginTop: '-50dvh',
                        transformOrigin: '50% 50%',
                      }
                    : {
                        position: 'absolute',
                        left: '460px',
                        top: '40px',
                        width: '1000px',
                        height: '1000px',
                      }
                }
              >
                <g fill="none" stroke="#8F1514" strokeWidth="2.2" vectorEffect="non-scaling-stroke">
                  {RINGS.map((r, i) => (
                    <circle
                      key={r}
                      cx={0}
                      cy={0}
                      r={r}
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1}
                      data-mpath
                      data-a={(i * 0.09).toFixed(3)}
                    />
                  ))}
                  {PETAL_LAYERS.map(([n, r, w], j) =>
                    Array.from({ length: n }, (_, i) => {
                      const a = (i * 360) / n;
                      const d = `M0,${-r} C${w},${-r - w * 0.9} ${w * 0.5},${-r - w * 1.7} 0,${-r - w * 2.1} C${-w * 0.5},${-r - w * 1.7} ${-w},${-r - w * 0.9} 0,${-r}`;
                      return (
                        <path
                          key={`${j}-${i}`}
                          d={d}
                          transform={`rotate(${a})`}
                          pathLength={1}
                          strokeDasharray={1}
                          strokeDashoffset={1}
                          data-mpath
                          data-a={(0.12 + j * 0.08 + (i / n) * 0.18).toFixed(3)}
                        />
                      );
                    }),
                  )}
                </g>
              </svg>

              {/* Starburst + radial ticks */}
              <svg
                ref={burstRef}
                viewBox="-500 -500 1000 1000"
                style={
                  isPortrait
                    ? {
                        position: 'absolute',
                        left: '50%',
                        top: '44%',
                        width: '92vw',
                        height: '92vw',
                        marginLeft: '-46vw',
                        marginTop: '-46vw',
                        opacity: 0,
                      }
                    : {
                        position: 'absolute',
                        left: '460px',
                        top: '40px',
                        width: '1000px',
                        height: '1000px',
                        opacity: 0,
                      }
                }
              >
                <polygon points={BURST_POINTS} fill="#F5CB20" />
                <g ref={ticksRef}>
                  {BURST_TICKS.map((tk, idx) => (
                    <line
                      key={idx}
                      x1={tk.x1}
                      y1={tk.y1}
                      x2={tk.x2}
                      y2={tk.y2}
                      stroke="#F1DFC0"
                      strokeWidth={3}
                    />
                  ))}
                </g>
              </svg>

              {/* 4 ENYUGMA artwork letter groups + tagline: flex-centered in Portrait so zero overlap across any aspect ratio */}
              <div
                className={
                  isPortrait
                    ? 'absolute inset-0 flex flex-col items-center justify-center px-4 pb-20 pointer-events-none'
                    : 'contents'
                }
              >
                <div
                  ref={presRef}
                  className="text-center font-sans font-bold text-mustard opacity-0 uppercase"
                  style={
                    isPortrait
                      ? {
                          position: 'relative',
                          marginBottom: '14px',
                          fontSize: 'clamp(11px, 3.1vw, 15px)',
                          letterSpacing: '0.28em',
                        }
                      : {
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          top: '132px',
                          fontSize: '24px',
                          letterSpacing: '0.42em',
                        }
                  }
                >
                  {INTRO_COPY.presenter}
                </div>

                <div
                  ref={logoRef}
                  style={
                    isPortrait
                      ? {
                          position: 'relative',
                          width: '92vw',
                          aspectRatio: '1494 / 488',
                          transformOrigin: '50% 50%',
                        }
                      : {
                          position: 'absolute',
                          left: '210px',
                          width: '1500px',
                          height: `${LH}px`,
                          top: `${logoTopLandscape}px`,
                        }
                  }
                >
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      ref={(el) => {
                        groupRefs.current[i].g = el;
                      }}
                      className="absolute inset-0"
                    >
                      <img
                        ref={(el) => {
                          groupRefs.current[i].sh = el;
                        }}
                        src={`${basePath}assets/intro/g${i}-sh.webp`}
                        alt=""
                        className="absolute inset-0 h-full w-full opacity-0"
                      />
                      <img
                        ref={(el) => {
                          groupRefs.current[i].ye = el;
                        }}
                        src={`${basePath}assets/intro/g${i}-ye.webp`}
                        alt=""
                        className="absolute inset-0 h-full w-full opacity-0"
                      />
                    </div>
                  ))}
                </div>

                {/* Flanking rules (desktop landscape) */}
                {!isPortrait && (
                  <>
                    <div
                      ref={r1Ref}
                      className="absolute h-[2px] w-[260px] bg-cream opacity-70"
                      style={{ left: '260px', top: '848px', transform: 'scaleX(0)', transformOrigin: 'right center' }}
                    />
                    <div
                      ref={r2Ref}
                      className="absolute h-[2px] w-[260px] bg-cream opacity-70"
                      style={{ right: '260px', top: '848px', transform: 'scaleX(0)', transformOrigin: 'left center' }}
                    />
                  </>
                )}

                {/* Tagline */}
                <div
                  ref={tagRef}
                  className="text-center font-sans font-semibold text-cream opacity-0 uppercase"
                  style={
                    isPortrait
                      ? {
                          position: 'relative',
                          marginTop: '24px',
                          maxWidth: '88vw',
                          fontSize: 'clamp(16px, 4.2vw, 24px)',
                          lineHeight: 1.45,
                          letterSpacing: '0.18em',
                          whiteSpace: 'normal',
                        }
                      : {
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          top: '830px',
                          fontSize: '34px',
                          letterSpacing: '0.35em',
                          whiteSpace: 'nowrap',
                        }
                  }
                >
                  {INTRO_COPY.tagline}
                </div>
              </div>
            </div>

            {/* Printed vignette + initial darkness */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(37,33,31,0.55) 100%)',
              }}
            />
            <div ref={darkRef} className="absolute inset-0 bg-charcoal pointer-events-none" />
          </div>

          {/* Screen-space controls: ENTER >= 48px tall on every viewport, SKIP after 1s */}
          {showEnter && (
            <div className="absolute inset-x-0 bottom-10 sm:bottom-12 z-20 flex justify-center px-4">
              <button
                ref={enterBtnRef}
                type="button"
                onClick={handleEnter}
                className="min-h-[52px] min-w-[200px] border-[3px] border-charcoal bg-mustard px-9 py-3 font-sans text-base sm:text-lg font-bold tracking-[0.28em] text-charcoal uppercase shadow-[6px_6px_0_var(--crimson)] transition-transform duration-150 hover:bg-gold hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px]"
              >
                {INTRO_COPY.enterLabel}
              </button>
            </div>
          )}

          {showSkip && !showEnter && (
            <button
              type="button"
              onClick={handleSkip}
              className="absolute right-4 bottom-4 sm:right-7 sm:bottom-6 z-20 min-h-[44px] border-2 border-cream bg-charcoal/85 px-4 py-2 font-sans text-xs font-bold tracking-[0.22em] text-cream uppercase hover:bg-mustard hover:text-charcoal hover:border-charcoal"
            >
              {INTRO_COPY.skipLabel}
            </button>
          )}
        </div>
      )}

      <ShardShatter active={shattering} onComplete={onFinish} />
    </>
  );
}
