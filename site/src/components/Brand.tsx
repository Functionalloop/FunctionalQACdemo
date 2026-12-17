import { cn } from '../lib/cn';

/** Proposed QMC monogram: amber disc, black Q, red "service" slash for a tail. */
export function Monogram({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#F2A900" />
      <circle cx="23" cy="22.5" r="10.5" fill="none" stroke="#0E0D0B" strokeWidth="5.5" />
      <path d="M27.5 27 L37 36.5" stroke="#F2A900" strokeWidth="10" />
      <path d="M27.5 27 L37 36.5" stroke="#C8161D" strokeWidth="5.2" strokeLinecap="square" />
    </svg>
  );
}

/** Wordmark lockup. tone = colour of the letters. */
export function Wordmark({
  tone = 'light',
  size = 'md',
  className,
}: {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const s = { sm: { m: 30, q: 'text-[26px]', d: 'text-[8.5px]' }, md: { m: 38, q: 'text-[32px]', d: 'text-[9.5px]' }, lg: { m: 54, q: 'text-[46px]', d: 'text-[12px]' } }[size];
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)} aria-label="QMC Any Car Service">
      <Monogram size={s.m} />
      <span className="flex flex-col leading-none">
        <span className={cn('display tracking-[-0.02em]', s.q, tone === 'light' ? 'text-white' : 'text-ink')}>
          QMC<span className="text-signal">.</span>
        </span>
        <span className={cn('mono mt-[3px] font-semibold uppercase tracking-[0.2em]', s.d, tone === 'light' ? 'text-amber' : 'text-ink/70')}>
          Any car service
        </span>
      </span>
    </span>
  );
}
