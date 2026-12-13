export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isLowPowerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const reduced = prefersReducedMotion();
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8;
  return reduced || cores <= 4;
}

export function getIntroShardCount(): number {
  if (prefersReducedMotion()) return 0;
  return isLowPowerDevice() ? 36 : 96;
}
