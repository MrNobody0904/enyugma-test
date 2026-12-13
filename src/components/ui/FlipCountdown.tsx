import { useEffect, useState } from 'react';
import { getCountdownSnapshot, type CountdownSnapshot } from '../../lib/countdown';
import { SITE_META } from '../../content/site';

export function FlipCountdown() {
  const [snap, setSnap] = useState<CountdownSnapshot>(() =>
    getCountdownSnapshot(SITE_META.countdownTargetIso),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSnap(getCountdownSnapshot(SITE_META.countdownTargetIso));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { label: 'DAYS', value: snap.days },
    { label: 'HRS', value: snap.hours },
    { label: 'MIN', value: snap.minutes },
    { label: 'SEC', value: snap.seconds },
  ];

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div
        className="grid grid-cols-4 gap-2 sm:gap-3"
        role="timer"
        aria-live="off"
        aria-label="Countdown to ENYUGMA festival start"
      >
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="relative flex flex-col items-center bg-charcoal text-cream border-[3px] border-charcoal shadow-[4px_4px_0_var(--crimson)] px-3 py-2 sm:px-4 sm:py-3 min-w-[66px] sm:min-w-[82px]"
          >
            {/* Split-flap horizontal crease */}
            <span
              className="pointer-events-none absolute left-0 right-0 top-[44%] h-[2px] bg-red/80"
              aria-hidden="true"
            />
            <span className="relative z-10 font-display text-2xl sm:text-4xl leading-none text-mustard tracking-wider">
              {cell.value}
            </span>
            <span className="mt-1.5 text-[10px] sm:text-xs font-bold tracking-[0.2em] text-cream">
              {cell.label}
            </span>
          </div>
        ))}
      </div>
      {snap.isTbaSample && (
        <p className="border-2 border-charcoal bg-cream px-2.5 py-0.5 text-[11px] font-bold tracking-[0.16em] text-charcoal uppercase">
          SAMPLE COUNTDOWN · OFFICIAL DATES TBA
        </p>
      )}
    </div>
  );
}
