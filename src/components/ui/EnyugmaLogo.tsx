interface EnyugmaLogoProps {
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}

const GROUPS = [0, 1, 2, 3] as const;

export function EnyugmaLogo({
  className = 'w-full max-w-[920px]',
  decorative = false,
}: EnyugmaLogoProps) {
  const basePath = import.meta.env.BASE_URL || '/';

  return (
    <div
      className={`relative aspect-[1494/488] select-none ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'ENYUGMA'}
      aria-hidden={decorative}
    >
      {GROUPS.map((i) => (
        <div key={i} className="absolute inset-0">
          <picture>
            <source srcSet={`${basePath}assets/intro/g${i}-sh.avif`} type="image/avif" />
            <img
              src={`${basePath}assets/intro/g${i}-sh.webp`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-contain pointer-events-none"
              decoding="async"
            />
          </picture>
          <picture>
            <source srcSet={`${basePath}assets/intro/g${i}-ye.avif`} type="image/avif" />
            <img
              src={`${basePath}assets/intro/g${i}-ye.webp`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-contain pointer-events-none"
              decoding="async"
            />
          </picture>
        </div>
      ))}
    </div>
  );
}
