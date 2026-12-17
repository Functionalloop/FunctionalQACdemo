/**
 * Expanding photo strips, modelled on the "SwatchAccordion" Framer component: one strip is open,
 * the rest stand as narrow tinted photos with a vertical title. Hover (after a short delay), click
 * or arrow keys open a strip; optional autoplay moves on with a progress bar and pauses on hover,
 * out of view and under reduced motion. Below md the strips stack into bars.
 */
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { responsive } from '@/lib/img';
import { cn } from '@/lib/utils';

export interface StripItem {
  key: string;
  title: string;
  body: ReactNode;
  image: string;
  alt: string;
  /** object-position of the photo */
  pos?: string;
  /** tint for the closed strip and the open panel's shade */
  tint: string;
  /** extra content under the text: a button, a message */
  footer?: ReactNode;
  /** content pinned to the right of the open panel (desktop) */
  aside?: ReactNode;
}

const CLOSED = 92;
const GAP = 8;
const EASE = [0.22, 1, 0.36, 1] as const;
const HOVER_DELAY = 110;

export function StripAccordion({
  items,
  defaultOpen = 0,
  autoplay = 0,
  className,
}: {
  items: StripItem[];
  defaultOpen?: number;
  /** seconds per strip; 0 turns autoplay off */
  autoplay?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(Math.min(defaultOpen, items.length - 1));
  const [hovered, setHovered] = useState(false);
  const [width, setWidth] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  const inView = useInView(trackRef, { amount: 0.4 });
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  // Autoplay only side by side: stacked bars would change height under a reader's thumb.
  const auto = wide && autoplay > 0 && !reduce;
  const playing = auto && inView && !hovered;

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Content of the open strip keeps the final width while the strip grows, so text never reflows.
  const panelWidth = Math.max(0, width - (items.length - 1) * (CLOSED + GAP));

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = items.length;
    const to =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : -1;
    if (to < 0) return;
    e.preventDefault();
    triggers.current[to]?.focus();
    setOpen(to);
  };

  return (
    <div
      ref={trackRef}
      className={cn('flex flex-col gap-2 md:h-[600px] md:flex-row', className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        window.clearTimeout(hoverTimer.current);
      }}
    >
      {items.map((it, i) => {
        const on = i === open;
        const panelId = `strip-panel-${it.key}`;
        return (
          <div
            key={it.key}
            className={cn(
              'dark group relative overflow-hidden rounded-xl bg-ink-3 text-white',
              'md:transition-[flex-grow,flex-basis] md:duration-[900ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              on ? 'md:flex-[1_1_0px]' : 'md:flex-[0_0_92px]',
            )}
            style={{ backgroundColor: it.tint }}
          >
            {/* photo */}
            <img
              {...responsive(it.image)}
              sizes="(min-width: 768px) 80vw, 100vw"
              alt={on ? it.alt : ''}
              loading="lazy"
              decoding="async"
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                on ? 'scale-100' : 'scale-[1.08] md:group-hover:scale-[1.12]',
              )}
              style={{ objectPosition: it.pos }}
            />
            {/* tint + scrim */}
            <div
              aria-hidden="true"
              className={cn('absolute inset-0 transition-opacity duration-700', on ? 'opacity-0' : 'opacity-[0.72]')}
              style={{ background: `linear-gradient(to top, ${it.tint}, ${it.tint}cc 55%, ${it.tint}99)` }}
            />
            <div
              aria-hidden="true"
              className={cn('absolute inset-0 transition-opacity duration-700', on ? 'opacity-100' : 'opacity-0')}
              style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.7) 38%, rgba(10,10,10,0.1) 75%)' }}
            />

            {/* trigger covers the strip */}
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              aria-expanded={on}
              aria-controls={panelId}
              onClick={() => setOpen(i)}
              onKeyDown={(e) => onKey(e, i)}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse' || on) return;
                window.clearTimeout(hoverTimer.current);
                hoverTimer.current = window.setTimeout(() => setOpen(i), HOVER_DELAY);
              }}
              onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
              className={cn(
                'absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber',
                on && 'pointer-events-none md:pointer-events-none',
              )}
            >
              <span className="sr-only">{it.title}</span>
            </button>

            {/* closed: number + vertical title (desktop), bar title (mobile) */}
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-0 flex transition-opacity',
                on ? 'opacity-0 duration-150' : 'opacity-100 delay-300 duration-500',
                'items-center gap-4 px-5 md:flex-col md:items-center md:justify-between md:px-0 md:py-7',
              )}
            >
              <span className="display text-[18px] text-white/75">{String(i + 1).padStart(2, '0')}</span>
              <span className="display text-[24px] leading-none md:[transform:rotate(180deg)] md:[writing-mode:vertical-rl] md:text-[30px]">
                {it.title}
              </span>
            </div>

            {/* open panel */}
            <div
              id={panelId}
              role="region"
              aria-label={it.title}
              className={cn('relative', on ? 'block' : 'h-16 md:h-auto')}
            >
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    key="panel"
                    initial={reduce ? false : { height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0, transition: { duration: 0.3 } }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="overflow-hidden md:h-full!"
                  >
                    <div
                      className="relative flex min-h-[540px] flex-col justify-end gap-8 p-6 md:h-[600px] md:min-h-0 md:flex-row md:items-end md:justify-between md:p-10 lg:p-12"
                      style={{ width: wide && width ? panelWidth : undefined }}
                    >
                      <div className="max-w-[520px]">
                        <Reveal delay={0.18}>
                          <span className="display text-[20px] text-amber">{String(i + 1).padStart(2, '0')}</span>
                        </Reveal>
                        <h3 className="display mt-3 text-[48px] leading-[0.95] md:text-[64px]">
                          <Words text={it.title} delay={0.24} />
                        </h3>
                        <Reveal delay={0.36}>
                          <div className="mt-4 text-[16px] leading-relaxed text-white/75">{it.body}</div>
                        </Reveal>
                        {it.footer && (
                          <Reveal delay={0.46}>
                            <div className="mt-7">{it.footer}</div>
                          </Reveal>
                        )}
                      </div>
                      {it.aside && (
                        <Reveal delay={0.55} className="hidden shrink-0 lg:block">
                          {it.aside}
                        </Reveal>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* autoplay progress */}
            {on && auto && (
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10">
                <div
                  key={`${open}-${inView}`}
                  className="h-full origin-left bg-amber"
                  style={{
                    animation: `strip-progress ${autoplay}s linear forwards`,
                    animationPlayState: playing ? 'running' : 'paused',
                  }}
                  onAnimationEnd={() => setOpen((o) => (o + 1) % items.length)}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Reveal({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Title words rise in turn, each fading out of a blur. */
function Words({ text, delay }: { text: string; delay: number }) {
  return (
    <span aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '0.35em', opacity: 0, filter: 'blur(10px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: delay + i * 0.06, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < text.split(' ').length - 1 && '\u00a0'}
        </span>
      ))}
    </span>
  );
}
