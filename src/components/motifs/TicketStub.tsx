import type { ReactNode } from 'react';

interface TicketStubProps {
  children: ReactNode;
  serial?: string;
  stubFooter?: ReactNode;
  variant?: 'cream' | 'mustard' | 'crimson';
  className?: string;
}

export function TicketStub({
  children,
  serial,
  stubFooter,
  variant = 'cream',
  className = '',
}: TicketStubProps) {
  const surfaceClass =
    variant === 'mustard'
      ? 'bg-mustard text-charcoal'
      : variant === 'crimson'
        ? 'bg-crimson text-cream'
        : 'paper-surface text-charcoal';

  return (
    <article
      className={`poster-card ticket-perforated flex flex-col justify-between p-5 sm:p-6 ${surfaceClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-1.5 border border-current opacity-20" />
      <div className="relative z-10 flex-1">{children}</div>
      {(serial || stubFooter) && (
        <div className="relative z-10 mt-5 border-t-2 border-dashed border-current/50 pt-3 flex items-center justify-between gap-2 text-xs font-bold tracking-widest uppercase">
          {serial && <span className="opacity-80">{serial}</span>}
          {stubFooter}
        </div>
      )}
    </article>
  );
}
