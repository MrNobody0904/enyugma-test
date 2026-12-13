export interface CountdownSnapshot {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isTbaSample: boolean;
}

const pad2 = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

// When fest date is TBA (targetIso === null), tick against a rolling 30-day sample placeholder
// so the retro flip-board renders live movement without inventing a fake real date.
const SAMPLE_FALLBACK_OFFSET_MS = 30 * 24 * 60 * 60 * 1000;
let sessionSampleTargetMs: number | null = null;

export function getCountdownSnapshot(targetIso: string | null): CountdownSnapshot {
  const isTbaSample = !targetIso;
  let targetMs: number;

  if (targetIso) {
    targetMs = new Date(targetIso).getTime();
  } else {
    if (sessionSampleTargetMs === null) {
      sessionSampleTargetMs = Date.now() + SAMPLE_FALLBACK_OFFSET_MS;
    }
    targetMs = sessionSampleTargetMs;
  }

  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
    isTbaSample,
  };
}
