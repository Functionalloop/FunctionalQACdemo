import { Link } from 'react-router-dom';
import { FadedImage, Reveal, SectionHeading, WhatsAppIcon } from '../components/common';
import { ALSO_HANDLED, SERVICES, type Service } from '../data/content';
import { StripAccordion, type StripItem } from '../components/StripAccordion';
import { cn } from '../lib/cn';
import { responsive } from '../lib/img';
import { waHref } from '../lib/site';
import type { ServiceId } from '../lib/types';

/** Makes the workshop sees most (the same ones as the sample cars). */
const MAKES = ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Kia', 'Toyota'];

const svc = (id: Service['id']) => SERVICES.find((s) => s.id === id)!;

// ---------------------------------------------------------------------------
// Services: the bento grid (photo cards, a dark insurance card, an amber
// pick & drop card), kept from the first version without icons or pills.
// ---------------------------------------------------------------------------
const PHOTO: Partial<Record<ServiceId, string>> = {
  periodic: '/images/service-periodic.jpg',
  bodyshop: '/images/service-bodyshop.jpg',
  polishing: '/images/service-polishing.jpg',
  tyres: '/images/service-tyres.jpg',
};

function PhotoCard({ s, className, pos, big }: { s: Service; className?: string; pos?: string; big?: boolean }) {
  return (
    <Link to={`/book?service=${s.id}`} className={cn('photo group flex min-h-[300px] flex-col justify-end rounded-xl p-6 text-white md:min-h-[340px] md:p-7 lg:min-h-0', className)}>
      <img {...responsive(PHOTO[s.id]!)} sizes="(min-width: 1024px) 50vw, 100vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: pos }} />
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gradient-to-t from-ink/90 via-ink/35 to-transparent" />
      <div className="relative z-[2]">
        <h3 className={cn('display', big ? 'text-[44px] md:text-[56px]' : 'text-[36px] md:text-[40px]')}>{s.title}</h3>
        <p className="mt-2 max-w-[440px] text-[14.5px] leading-relaxed text-white/75">{s.blurb}</p>
        {big && <p className="mt-3 text-[13.5px] text-white/55">{s.covers.join(' · ')}</p>}
        <span className="mt-4 inline-block text-[14px] font-semibold text-amber underline-offset-4 group-hover:underline">Book this service</span>
      </div>
    </Link>
  );
}

function TextCard({ s, className }: { s: Service; className?: string }) {
  return (
    <Link to={`/book?service=${s.id}`} className={cn('card-paper group flex flex-col justify-end p-6 text-ink transition hover:border-ink/30 md:min-h-[260px] md:p-7 lg:min-h-0', className)}>
      <div>
        <h3 className="display text-[32px] md:text-[36px]">{s.title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">{s.blurb}</p>
        <span className="mt-4 inline-block text-[14px] font-semibold underline-offset-4 group-hover:underline">Book this service</span>
      </div>
    </Link>
  );
}

export function Services() {
  const insurance = svc('insurance');
  const pickup = svc('pickup');
  return (
    <section id="services" className="section-y bg-paper text-ink">
      <div className="wrap">
        <SectionHeading
          title="One workshop"
          muted="for every badge."
          action={
            <div className="md:max-w-[640px] md:text-right">
              <div className="mono text-[11px] uppercase tracking-[0.14em] text-ink/45">Every make, under one roof</div>
              <ul className="display mt-3 flex flex-wrap gap-2 text-[21px] text-ink/80 md:justify-end md:text-[23px]">
                {MAKES.map((m) => (
                  <li
                    key={m}
                    className="rounded-lg border border-ink/10 bg-white px-3.5 pb-1 pt-1.5 leading-none shadow-[0_1px_0_rgba(10,10,10,0.04)] transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          }
        />

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[268px] lg:grid-cols-12">
            <PhotoCard s={svc('periodic')} big pos="50% 60%" className="md:col-span-2 lg:col-span-6 lg:row-span-2" />
            <TextCard s={svc('repairs')} className="lg:col-span-3" />
            <TextCard s={svc('alignment')} className="lg:col-span-3" />

            <Link
              to="/#insurance"
              className="dark group relative flex min-h-[230px] flex-col justify-between gap-6 overflow-hidden rounded-xl bg-ink p-6 md:min-h-[260px] text-white md:col-span-2 md:p-7 lg:col-span-6"
            >
              <span className="self-end text-[13.5px] text-white/50 underline-offset-4 group-hover:text-white group-hover:underline">How claims work</span>
              <div>
                <h3 className="display text-[40px] md:text-[48px]">{insurance.title}</h3>
                <p className="mt-2 max-w-[520px] text-[14.5px] leading-relaxed text-white/65">{insurance.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] text-white/60">
                  {insurance.covers.map((c, i) => (
                    <span key={c}>
                      <span className="display text-[15px] text-amber">0{i + 1}</span> {c}
                    </span>
                  ))}
                </div>
              </div>
            </Link>

            <PhotoCard s={svc('bodyshop')} big pos="55% 50%" className="lg:col-span-4 lg:row-span-2" />
            <PhotoCard s={svc('polishing')} pos="50% 40%" className="lg:col-span-4" />
            <PhotoCard s={svc('tyres')} pos="50% 62%" className="lg:col-span-4" />

            <Link
              to="/book?service=pickup"
              className="group relative flex min-h-[230px] flex-col justify-between gap-6 overflow-hidden rounded-xl bg-amber p-6 md:min-h-[260px] text-ink md:col-span-2 md:p-7 lg:col-span-8"
            >
              <FadedImage
                src="/images/pickup-coast.jpg"
                sizes="(min-width: 1024px) 45vw, 70vw"
                position="62% 55%"
                opacity={0.5}
                blend="multiply"
                mask="linear-gradient(to left, black 25%, transparent 80%)"
                className="left-auto w-[70%]"
              />
              <span className="btn btn-ink btn-sm relative self-start">Book free pickup</span>
              <div className="relative">
                <h3 className="display text-[44px] md:text-[56px]">{pickup.title}</h3>
                <p className="mt-1 max-w-[520px] text-[15px] leading-relaxed text-ink/75">{pickup.blurb}</p>
              </div>
            </Link>
          </div>
        </Reveal>

        <ServiceList />
      </div>
    </section>
  );
}

/** Every service and what it covers, as a plain index under the bento grid. */
function ServiceList() {
  return (
    <div className="mt-16 md:mt-28">
      <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h3 className="display text-[40px] leading-[0.95] md:text-[52px]">
          The full list. <span className="text-ink/35">All makes, all models.</span>
        </h3>
        <a href={waHref('Hi QMC, I have a question about a service for my car.')} className="btn btn-line-ink shrink-0 self-start md:self-auto">
          Ask about something else
        </a>
      </Reveal>

      <Reveal delay={0.05} className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Link key={s.id} to={`/book?service=${s.id}`} className="group grid grid-cols-[44px_1fr] border-t border-ink/12 py-5 md:py-6">
            <span className="display pt-[3px] text-[18px] text-ink/30 transition-colors group-hover:text-amber-deep">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="display block text-[24px] leading-none decoration-2 md:text-[26px] underline-offset-4 group-hover:underline">{s.title}</span>
              <span className="mt-2 block text-[14.5px] leading-[1.65] text-ink/60 md:mt-3 md:leading-[1.75]">{s.covers.join(' · ')}</span>
            </span>
          </Link>
        ))}
        <div className="grid grid-cols-[44px_1fr] border-t border-ink/12 py-5 md:py-6">
          <span className="display pt-[3px] text-[18px] text-ink/30">{String(SERVICES.length + 1).padStart(2, '0')}</span>
          <span>
            <span className="display block text-[26px] leading-none">Also handled</span>
            <span className="mt-2 block text-[14.5px] leading-[1.65] text-ink/60 md:mt-3 md:leading-[1.75]">{ALSO_HANDLED.join(' · ')}</span>
          </span>
        </div>
      </Reveal>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pick & drop: expanding photo strips, one per stage of a pickup
// ---------------------------------------------------------------------------
const PICKUP_STRIPS: StripItem[] = [
  {
    key: 'pickup',
    title: 'Pickup your car',
    body: 'Free doorstep pick-up. Choose a slot online, hand over the keys at home or work, and get on with your day.',
    image: '/images/pickup-coast.jpg',
    alt: 'Red Maruti Suzuki Brezza parked on coastal grass by the sea',
    pos: '62% 55%',
    tint: '#c8161d',
    footer: (
      <Link to="/book?service=pickup" className="btn btn-amber btn-lg">
        Book free pickup
      </Link>
    ),
  },
  {
    key: 'fix',
    title: 'Get your car fixed',
    body: 'Your car goes to our Verna workshop. The estimate comes to you on WhatsApp, and work starts only after you approve.',
    image: '/images/service-periodic.jpg',
    alt: 'Used oil being drained from a car on a workshop lift',
    pos: '50% 40%',
    tint: '#2e2e2e',
    footer: (
      <Link to="/book" className="btn btn-amber btn-lg">
        Book a service
      </Link>
    ),
  },
  {
    key: 'drop',
    title: 'Drop off your car',
    body: 'When it’s ready, we bring it back to your door. Every stage arrives on WhatsApp along the way.',
    image: '/images/cta-goa.jpg',
    alt: 'Mahindra Thar outside Shri Ajoba Temple in Querim, Goa',
    pos: '62% 55%',
    tint: '#b07a00',
    footer: (
      <Link to="/track" className="btn btn-line btn-lg">
        Track my car
      </Link>
    ),
  },
];

export function PickDrop() {
  return (
    <section id="pick-drop" className="section-y bg-paper pt-16 text-ink md:pt-20 lg:pt-24">
      <div className="wrap">
        <SectionHeading
          title="We come"
          muted="to you."
          action={
            <Link to="/book?service=pickup" className="btn btn-ink btn-lg">
              Book free pickup
            </Link>
          }
        />
        <Reveal className="mt-10 md:mt-12">
          <StripAccordion items={PICKUP_STRIPS} autoplay={6} />
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Insurance (dark, with the workshop photo faded into the background)
// ---------------------------------------------------------------------------
export function Insurance() {
  const steps = svc('insurance').covers;
  return (
    <section id="insurance" className="dark section-y relative overflow-hidden bg-ink">
      <FadedImage
        src="/images/service-bodyshop.jpg"
        position="40% 50%"
        opacity={0.4}
        mask="linear-gradient(to left, black 15%, transparent 80%)"
        className="left-auto w-full lg:w-[62%]"
      />
      <div className="wrap relative">
        <div className="max-w-[640px]">
          <SectionHeading tone="dark" title="Accident?" muted="We do the paperwork." />
          <Reveal delay={0.05}>
            <p className="lede mt-6 max-w-[500px] text-white/65">
              Cashless claims with almost all insurance companies in Goa, and preferred by leading insurers. We register the claim and do
              the complete paperwork.
            </p>
            <ol className="mt-8 grid grid-cols-2 gap-x-6 border-t md:mt-10 md:gap-x-8 border-white/12">
              {steps.map((t, i) => (
                <li key={t} className="border-b border-white/12 py-5">
                  <span className="display text-[20px] text-amber">0{i + 1}</span>
                  <div className="mt-1.5 text-[17px] font-semibold text-white">{t}</div>
                </li>
              ))}
            </ol>
            <div className="btn-row mt-10">
              <Link to="/book?service=insurance" className="btn btn-amber btn-lg">
                Book an insurance repair
              </Link>
              <a href={waHref('Hi QMC, I need help with an insurance claim.')} target="_blank" rel="noreferrer" className="btn btn-line btn-lg">
                <WhatsAppIcon size={17} className="text-wa" /> Ask on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
