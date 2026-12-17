import type { CSSProperties, ReactNode } from 'react';
import { BlurFade } from '@/components/ui/blur-fade';
import { carPhoto } from '../data/cars';
import { cn } from '../lib/cn';
import { responsive } from '../lib/img';

/** WhatsApp glyph (Simple Icons, CC0) for click-to-chat buttons. */
export function WhatsAppIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** Pulsing red "live" dot. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex h-2 w-2', className)} aria-hidden="true">
      <span className="absolute inset-0 animate-ping-dot rounded-full bg-signal-bright" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-bright" />
    </span>
  );
}

/** Phones fade and rise without the blur: animating a filter on every section is heavy on budget Android phones. */
const REVEAL_BLUR = typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches ? '5px' : '0px';

/** Scroll reveal: Magic UI's BlurFade, triggered once in view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <BlurFade inView inViewMargin="-60px" direction="up" offset={18} duration={0.55} delay={delay} blur={REVEAL_BLUR} className={className}>
      {children}
    </BlurFade>
  );
}

/**
 * A photo used as a faded, blended background (instead of grid lines).
 * Greyscale, low opacity and masked so it melts into the section colour.
 */
export function FadedImage({
  src,
  className,
  position = 'center',
  opacity = 0.35,
  mask = 'linear-gradient(to left, black 25%, transparent 90%)',
  blend = 'luminosity',
  grayscale = true,
  sizes = '100vw',
}: {
  src: string;
  className?: string;
  position?: string;
  opacity?: number;
  mask?: string;
  blend?: CSSProperties['mixBlendMode'];
  grayscale?: boolean;
  /** How wide the photo is drawn, for picking a size from its srcSet. */
  sizes?: string;
}) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <img
        {...responsive(src)}
        sizes={sizes}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn('h-full w-full object-cover', grayscale && 'grayscale')}
        style={{ objectPosition: position, opacity, mixBlendMode: blend, maskImage: mask, WebkitMaskImage: mask, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
      />
    </div>
  );
}

/** Section heading: one line in full colour, the second line greyed (GarageXI). */
export function SectionHeading({
  title,
  muted,
  tone = 'light',
  as: Tag = 'h2',
  className,
  action,
}: {
  title: ReactNode;
  muted?: ReactNode;
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2';
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <Reveal>
        <Tag className={cn('h-section max-w-[14ch]', tone === 'dark' ? 'text-white' : 'text-ink')}>
          {title}
          {muted && (
            <>
              {' '}
              <span className={tone === 'dark' ? 'text-white/40' : 'text-ink/35'}>{muted}</span>
            </>
          )}
        </Tag>
      </Reveal>
      {action && (
        <Reveal delay={0.08} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}

export function CarPhoto({
  make,
  model,
  className,
  rounded = 'rounded-lg',
  sizes = '240px',
}: {
  make: string;
  model: string;
  className?: string;
  rounded?: string;
  /** How wide the photo is drawn (default: a card thumbnail). */
  sizes?: string;
}) {
  const p = carPhoto(make, model);
  if (!p) {
    return (
      <div className={cn('grid place-items-center bg-ink-3 px-3 text-center text-white/45', rounded, className)}>
        <span className="display text-[22px] leading-none">{make || 'Your car'}</span>
      </div>
    );
  }
  return (
    <div className={cn('photo photo-flat', rounded, className)}>
      <img {...responsive(p.src)} sizes={sizes} alt={`${make} ${model}`} loading="lazy" decoding="async" style={{ objectPosition: p.pos ?? 'center' }} />
    </div>
  );
}
