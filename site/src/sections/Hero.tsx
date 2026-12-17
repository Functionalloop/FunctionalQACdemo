import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Marquee } from '@/components/ui/marquee';
import { NumberTicker } from '@/components/ui/number-ticker';
import { TICKER } from '../data/content';
import { responsive } from '../lib/img';
import { SITE } from '../lib/site';

function Line({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.75, 0.15, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const, delay },
});

/** Workshop photo (Unsplash, see Credits). Framed on its right half: lifts, the red SUV and the car on the ramp. */
const HERO_PHOTO = '/images/hero-workshop.jpg';
/**
 * Both copies (desktop and phone) carry the same srcSet and sizes, so the browser fetches one file even though
 * the hidden copy's <img> still loads. index.html preloads the same candidates on the home page.
 */
const HERO_SIZES = '(min-width: 1024px) 64vw, 100vw';

function HeroPhoto({ className, position }: { className?: string; position: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.img
      {...responsive(HERO_PHOTO)}
      sizes={HERO_SIZES}
      alt=""
      fetchPriority="high"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
      style={{ objectPosition: position }}
    />
  );
}

/** Address, hours and a directions link: the company's front door. */
function VisitCard() {
  return (
    <a
      href={SITE.directionsUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex w-fit items-start gap-3.5 rounded-xl border border-white/12 bg-ink/70 p-4 pr-6 backdrop-blur-md transition hover:border-white/30"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-amber text-ink">
        <MapPin size={19} />
      </span>
      <span className="text-[14px] leading-snug">
        <span className="block font-semibold text-white">Verna Industrial Estate, Goa</span>
        <span className="block text-white/60">{SITE.hours}</span>
        <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-amber group-hover:underline">
          Get directions <ArrowUpRight size={14} />
        </span>
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section className="dark relative overflow-hidden bg-ink">
      {/* Desktop: the photo fills the right of the hero and fades into the ink behind the text. */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[64%] overflow-hidden lg:block">
        <HeroPhoto className="h-full w-full object-cover" position="86% 58%" />
        <div className="absolute inset-0 bg-ink/15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-ink)_0%,rgb(10_10_10/0.82)_22%,rgb(10_10_10/0.25)_52%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* Mobile and tablet: the photo sits on top and fades down into the text. */}
      <div aria-hidden="true" className="relative h-[280px] overflow-hidden sm:h-[380px] lg:hidden">
        <HeroPhoto className="h-full w-full object-cover" position="84% 60%" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      </div>

      <div className="wrap relative pb-16 pt-2 sm:pt-6 lg:flex lg:min-h-[760px] lg:items-center lg:py-24">
        <div className="max-w-[720px]">
          {/* The red full stop is the one from the QMC wordmark. */}
          <h1 className="display text-[clamp(58px,7vw,112px)] text-white">
            <Line delay={0.1}>Any car,</Line>
            <Line delay={0.2}>
              <span className="text-amber">under one roof</span>
              <span className="text-signal-bright">.</span>
            </Line>
          </h1>

          <motion.p {...fade(0.4)} className="lede mt-7 max-w-[480px] text-white/75 md:text-[19px]">
            Servicing, repairs and body work for every brand in Verna, Goa, with free pick-up &amp; drop from your door.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-9 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <Link to="/book" className="btn btn-amber btn-lg">
              Book free pickup
            </Link>
            <Link to="/track" className="btn btn-line btn-lg bg-ink/40 backdrop-blur-sm">
              Track my car
            </Link>
          </motion.div>

          <motion.dl {...fade(0.65)} className="mt-12 grid max-w-[600px] grid-cols-3 gap-4 border-t sm:gap-6 border-white/12 pt-7">
            <a href={SITE.reviewsUrl} target="_blank" rel="noreferrer" className="group block">
              <dt className="sr-only">Google reviews</dt>
              <dd className="display text-[28px] text-white min-[400px]:text-[34px] md:text-[42px]">
                <NumberTicker value={SITE.reviewsCount} duration={1.8} delay={0.6} className="tracking-normal text-white dark:text-white" />
              </dd>
              <dd className="mt-1 text-[13.5px] text-white/55 underline-offset-4 group-hover:text-white group-hover:underline">Google reviews</dd>
            </a>
            <div>
              <dt className="display text-[28px] text-white min-[400px]:text-[34px] md:text-[42px]">Cashless</dt>
              <dd className="mt-1 text-[13.5px] text-white/55">insurance claims</dd>
            </div>
            <div>
              <dt className="display text-[28px] text-white min-[400px]:text-[34px] md:text-[42px]">Genuine</dt>
              <dd className="mt-1 text-[13.5px] text-white/55">parts on every job</dd>
            </div>
          </motion.dl>

          <motion.div {...fade(0.75)} className="mt-10 lg:hidden">
            <VisitCard />
          </motion.div>
        </div>
      </div>

      {/* Desktop: where to find QMC, pinned to the photo. */}
      <motion.div {...fade(0.8)} className="absolute bottom-12 right-12 hidden lg:block">
        <VisitCard />
      </motion.div>
    </section>
  );
}

/** Trust bar under the hero (Camber), on Magic UI's Marquee. */
export function Ticker() {
  return (
    <div className="border-y border-ink bg-amber text-ink" aria-label={TICKER.join(', ')}>
      <Marquee repeat={3} className="p-0 py-[15px] [--duration:40s] [--gap:0px]" aria-hidden="true">
        {TICKER.map((t) => (
          <span key={t} className="display flex items-center gap-7 pl-7 text-[30px] md:text-[36px]">
            {t}
            <span className="h-2 w-2 rotate-45 bg-signal" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
