import type { ReactNode } from 'react';
import { Check, CheckCheck } from 'lucide-react';
import { StickyScroll, type StickyItem } from '@/components/ui/sticky-scroll-reveal';
import { LiveDot, SectionHeading, WhatsAppIcon } from '../components/common';
import { STEPS } from '../data/content';
import { cn } from '../lib/cn';
import { responsive } from '../lib/img';

// ---------------------------------------------------------------------------
// How it works: GarageXI's numbered steps beside a sticky photo.
// The photo melts into ink (as in the hero) and carries a piece of the real
// product for that step: the booking, the WhatsApp, the quote, the tracker.
// Figures and times are samples for the concept.
// ---------------------------------------------------------------------------

interface Stat {
  big: string;
  small: string;
  accent?: boolean;
}

const STEP_MEDIA: { src: string; pos?: string; tag: string; stats: [Stat, Stat] }[] = [
  {
    src: '/images/cars/creta.jpg',
    pos: '50% 45%',
    tag: 'Booking',
    stats: [
      { big: '2 min', small: 'to book, no app', accent: true },
      { big: '4 slots', small: 'a day, 9 am to 6 pm' },
    ],
  },
  {
    src: '/images/pickup-coast.jpg',
    pos: '45% 40%',
    tag: 'Pick-up',
    stats: [
      { big: '₹0', small: 'pick-up & drop', accent: true },
      { big: '30 min', small: 'call before we arrive' },
    ],
  },
  {
    src: '/images/service-periodic.jpg',
    pos: '50% 30%',
    tag: 'Inspection',
    stats: [
      { big: 'Itemised', small: 'quote on WhatsApp', accent: true },
      { big: 'You', small: 'approve before work' },
    ],
  },
  {
    src: '/images/cta-goa.jpg',
    pos: '62% 45%',
    tag: 'Drop',
    stats: [
      { big: 'Every', small: 'stage on WhatsApp', accent: true },
      { big: 'Door', small: 'to door, across Goa' },
    ],
  },
];

/** Small dark glass card that sits on the photo. */
function Glass({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-white/10 bg-ink-2/80 p-4 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md',
        className,
      )}
    >
      {children}
    </div>
  );
}

// 01: the booking the customer just made.
function BookingTicket() {
  const rows: [string, string][] = [
    ['Service', 'Periodic + AC check'],
    ['Pick-up', 'Tomorrow · 9 – 11 am'],
    ['From', 'Verna'],
  ];
  return (
    <Glass className="w-[290px]">
      <div className="flex items-center justify-between">
        <span className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">Job QMC-2612-0416</span>
        <span className="rounded-full bg-amber px-2 py-0.5 text-[11px] font-semibold text-ink">Booked</span>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="display text-[26px] leading-none">Hyundai Creta</span>
        <span className="mono rounded border border-white/20 px-1.5 py-0.5 text-[10.5px] text-white/75">GA 08 H 5402</span>
      </div>
      <dl className="mt-3 divide-y divide-white/[0.07] border-t border-white/10 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 py-1.5">
            <dt className="text-white/45">{k}</dt>
            <dd className="font-medium text-white/90">{v}</dd>
          </div>
        ))}
      </dl>
    </Glass>
  );
}

// 02: the WhatsApp that lands when the car is collected.
function PickupMessage() {
  return (
    <div className="w-[300px] overflow-hidden rounded-xl shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2.5 bg-wa-deep px-3.5 py-2.5 text-white">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
          <WhatsAppIcon size={15} />
        </span>
        <span className="text-[13.5px] font-semibold leading-tight">
          QMC · Any Car Service
          <span className="block text-[11px] font-normal text-white/70">Business account</span>
        </span>
      </div>
      <div className="bg-wa-wall p-3">
        <div className="rounded-lg rounded-tl-none bg-white px-3 py-2 text-[13.5px] leading-snug text-ink shadow-sm">
          Your Brezza was picked up at <b>9:42 am</b> and is on its way to our Verna workshop 🚗
          <span className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-ink/45">
            9:42 am <CheckCheck size={13} className="text-wa-link" />
          </span>
        </div>
        <div className="mt-1.5 rounded-lg bg-white py-1.5 text-center text-[13px] font-medium text-wa-link shadow-sm">Track my car</div>
      </div>
    </div>
  );
}

// 03: the itemised quote, waiting on one tap.
function QuoteCard() {
  const lines: [string, string, string][] = [
    ['Engine oil & oil filter', '₹3,450', 'text-signal-bright'],
    ['Air & cabin filter', '₹1,250', 'text-amber'],
    ['Front brake pads', '₹2,600', 'text-amber'],
  ];
  return (
    <Glass className="w-[300px]">
      <div className="flex items-center justify-between">
        <span className="display text-[22px] leading-none">Estimate</span>
        <span className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">Sample</span>
      </div>
      <ul className="mt-3 divide-y divide-white/[0.07] border-y border-white/10 text-[13px]">
        {lines.map(([label, amt, dot]) => (
          <li key={label} className="flex items-center gap-2 py-1.5">
            <span className={cn('text-[9px]', dot)}>●</span>
            <span className="flex-1 text-white/80">{label}</span>
            <span className="mono text-white/90">{amt}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-baseline justify-between">
        <span className="text-[12.5px] text-white/50">Total</span>
        <span className="display text-[24px] leading-none text-white">₹7,300</span>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <span className="flex items-center justify-center gap-1.5 rounded-lg bg-amber py-2 text-[13px] font-semibold text-ink">
          <Check size={15} strokeWidth={2.6} /> Approve estimate
        </span>
        <span className="rounded-lg border border-white/15 px-3 py-2 text-[13px] text-white/75">Call me</span>
      </div>
    </Glass>
  );
}

// 04: the tracker, at the last stage.
function DropTracker() {
  const stages: [string, string][] = [
    ['Picked up', 'Tue 9:42'],
    ['Quote approved', 'Tue 12:10'],
    ['Repair, QC & wash', 'Wed 3:30'],
  ];
  return (
    <Glass className="w-[280px]">
      <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">Track · QMC-2612-0416</div>
      <ol className="mt-3">
        {stages.map(([s, t]) => (
          <li key={s} className="relative flex items-center gap-3 pb-3">
            <span className="absolute left-[9px] top-5 h-full w-[2px] bg-amber/70" />
            <span className="relative grid h-5 w-5 place-items-center rounded-full bg-amber text-ink">
              <Check size={12} strokeWidth={3} />
            </span>
            <span className="flex-1 text-[13px] text-white/70">{s}</span>
            <span className="mono text-[11px] text-white/40">{t}</span>
          </li>
        ))}
        <li className="flex items-center gap-3">
          <span className="relative grid h-5 w-5 place-items-center rounded-full border-2 border-signal-bright bg-ink">
            <LiveDot className="h-1.5 w-1.5" />
          </span>
          <span className="flex-1 text-[14px] font-semibold text-white">Out for drop · Verna</span>
          <span className="mono text-[11px] text-amber">by 5:15</span>
        </li>
      </ol>
    </Glass>
  );
}

const WIDGETS = [BookingTicket, PickupMessage, QuoteCard, DropTracker];

function StepPhoto({ i }: { i: number }) {
  const m = STEP_MEDIA[i];
  return <img {...responsive(m.src)} sizes="(min-width: 1024px) 50vw, 100vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: m.pos }} />;
}

/** Blend into ink, the same way the hero photo fades into the black behind its text. Fixed: it never animates. */
function StepBlend() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-ink/20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(10_10_10/0.9)_24%,rgb(10_10_10/0.35)_52%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(10_10_10/0.75)_0%,rgb(10_10_10/0.2)_35%,transparent_60%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/70 to-transparent" />
    </div>
  );
}

function StepOverlay({ i }: { i: number }) {
  const m = STEP_MEDIA[i];
  const Widget = WIDGETS[i];
  return (
    <div className="dark absolute inset-0">
      {/* Step meter */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-6 lg:p-7">
        <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-white/70 sm:text-[11px]">
          Step {STEPS[i].n} <span className="text-white/35">/ 0{STEPS.length}</span> · {m.tag}
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          {STEPS.map((s, k) => (
            <span key={s.n} className={cn('h-[3px] w-5 rounded-full sm:w-7', k <= i ? 'bg-amber' : 'bg-white/20')} />
          ))}
        </span>
      </div>

      {/* The product, on the dark part of the photo */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-8">
        <div className="hidden sm:block">
          <Widget />
        </div>
        <dl className="grid grid-cols-2 gap-6 border-t border-white/12 pt-4 sm:mt-6 sm:pt-5">
          {m.stats.map((s) => (
            <div key={s.small}>
              <dt className={cn('display text-[26px] leading-none sm:text-[38px]', s.accent ? 'text-amber' : 'text-white')}>
                {s.big}
                {s.accent && <span className="text-signal-bright">.</span>}
              </dt>
              <dd className="mt-1 text-[12px] text-white/55 sm:text-[13.5px]">{s.small}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const items: StickyItem[] = STEPS.map((s, i) => ({
    key: s.n,
    body: (
      <div
        className={cn(
          'border-t border-ink/12 pt-6 md:pt-7 transition-[background-color,color,box-shadow,transform] duration-500',
          'lg:flex lg:min-h-[30vh] lg:flex-col lg:justify-center lg:rounded-xl lg:border-0 lg:bg-[#f2f2f2] lg:px-10 lg:py-9',
          'lg:group-data-[active=true]:bg-ink lg:group-data-[active=true]:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]',
        )}
      >
        <div className="display text-[22px] text-ink/40 transition-colors duration-500 lg:group-data-[active=true]:text-amber">{s.n}</div>
        <h3 className="display mt-2 text-[40px] text-ink transition-colors duration-500 md:mt-3 md:text-[56px] lg:text-ink/45 lg:group-data-[active=true]:text-white">
          {s.title}
        </h3>
        <p className="mt-3 max-w-[440px] text-[16px] leading-relaxed md:mt-4 md:text-[17px] text-ink/65 transition-colors duration-500 lg:text-ink/40 lg:group-data-[active=true]:text-white/70">
          {s.body}
        </p>
      </div>
    ),
    media: <StepPhoto i={i} />,
    overlay: <StepOverlay i={i} />,
  }));

  return (
    <section id="how" className="section-y bg-white text-ink">
      <div className="wrap">
        <StickyScroll
          items={items}
          blend={<StepBlend />}
          mediaClassName="bg-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]"
          header={<SectionHeading title="Book in two minutes." muted="We handle the rest." className="mb-8 lg:mb-6" />}
        />
      </div>
    </section>
  );
}
