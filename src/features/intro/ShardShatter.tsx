import { useEffect, useMemo, useRef } from 'react';
import { getIntroShardCount, prefersReducedMotion } from '../../lib/motion';

interface ShardShatterProps {
  active: boolean;
  onComplete: () => void;
}

interface ShardSpec {
  id: number;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  clipPath: string;
  bg: string;
  tx: number;
  ty: number;
  rot: number;
  delay: number;
}

// Deterministic pseudo-random helper so shard cuts look crisp and organic without Math.random layout jitter
function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const PALETTE = ['#D92F24', '#D92F24', '#D92F24', '#8F1514', '#D92F24', '#F5CB20'];

export function ShardShatter({ active, onComplete }: ShardShatterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shardCount = useMemo(() => getIntroShardCount(), []);

  const shards = useMemo<ShardSpec[]>(() => {
    if (shardCount === 0) return [];
    const cols = shardCount <= 40 ? 6 : 12;
    const rows = Math.ceil(shardCount / cols);
    const cellW = 100 / cols;
    const cellH = 100 / rows;
    const list: ShardSpec[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (idx >= shardCount) break;
        const s1 = seeded(idx + 1);
        const s2 = seeded(idx + 101);
        const s3 = seeded(idx + 201);

        const cx = (c + 0.5) / cols - 0.5;
        const cy = (r + 0.5) / rows - 0.5;
        const dist = Math.hypot(cx, cy);
        const angle = Math.atan2(cy, cx) + (s1 - 0.5) * 0.45;
        const force = 420 + s2 * 520;

        const p1 = `${Math.round(s1 * 18)}% 0%`;
        const p2 = `100% ${Math.round(s2 * 22)}%`;
        const p3 = `${Math.round(82 + s3 * 18)}% 100%`;
        const p4 = `0% ${Math.round(78 + s1 * 22)}%`;

        list.push({
          id: idx,
          leftPct: c * cellW - 1.2,
          topPct: r * cellH - 1.2,
          widthPct: cellW + 2.8,
          heightPct: cellH + 2.8,
          clipPath: `polygon(${p1}, ${p2}, ${p3}, ${p4})`,
          bg: PALETTE[idx % PALETTE.length],
          tx: Math.cos(angle) * force,
          ty: Math.sin(angle) * force + 240,
          rot: (s3 - 0.5) * 140,
          delay: Math.min(0.14, dist * 0.16),
        });
      }
    }
    return list;
  }, [shardCount]);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion() || shards.length === 0) {
      const t = window.setTimeout(onComplete, 80);
      return () => clearTimeout(t);
    }

    const root = containerRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLDivElement>('[data-shard]'));
    const animations: Animation[] = [];

    // Brief crack moment (90ms) then fly shards outward with transform + opacity only
    const startTimer = window.setTimeout(() => {
      nodes.forEach((node, i) => {
        const spec = shards[i];
        if (!spec) return;
        node.style.willChange = 'transform, opacity';
        const anim = node.animate(
          [
            { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)', opacity: 1 },
            {
              transform: `translate3d(${spec.tx}px, ${spec.ty}px, 0) rotate(${spec.rot}deg) scale(0.84)`,
              opacity: 0,
            },
          ],
          {
            duration: 720,
            delay: spec.delay * 1000,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          },
        );
        animations.push(anim);
      });
    }, 90);

    const finishTimer = window.setTimeout(() => {
      nodes.forEach((node) => {
        node.style.willChange = 'auto';
      });
      onComplete();
    }, 920);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(finishTimer);
      animations.forEach((a) => a.cancel());
    };
  }, [active, shards, onComplete]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[115] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Initial paper crack lines radiating from center */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full z-20 opacity-90"
      >
        <g stroke="#25211F" strokeWidth="4" fill="none">
          <path d="M500,500 L430,310 L350,120 L290,0" />
          <path d="M500,500 L640,360 L790,200 L960,0" />
          <path d="M500,500 L720,520 L880,610 L1000,720" />
          <path d="M500,500 L480,700 L390,850 L320,1000" />
          <path d="M500,500 L260,540 L110,640 L0,760" />
          <path d="M500,500 L250,410 L120,250 L0,140" />
        </g>
        <g stroke="#F1DFC0" strokeWidth="2" fill="none">
          <path d="M503,502 L433,312 L353,122 L293,2" />
          <path d="M503,502 L643,362 L793,202 L963,2" />
          <path d="M503,502 L263,542 L113,642 L3,762" />
        </g>
      </svg>

      {/* Capped paper-cut shards (<= 96) */}
      {shards.map((s) => (
        <div
          key={s.id}
          data-shard
          className="absolute border border-charcoal/40"
          style={{
            left: `${s.leftPct}%`,
            top: `${s.topPct}%`,
            width: `${s.widthPct}%`,
            height: `${s.heightPct}%`,
            clipPath: s.clipPath,
            backgroundColor: s.bg,
          }}
        />
      ))}
    </div>
  );
}
