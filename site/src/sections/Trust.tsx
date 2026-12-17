import { BadgeCheck, CarFront, ChevronLeft, ChevronRight, Phone as PhoneIcon, ReceiptText, ShieldCheck, SprayCan, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import CircularText from '../components/CircularText';
import { FadedImage, Reveal, SectionHeading, WhatsAppIcon } from '../components/common';
import { FAQS, REVIEWS, WHY } from '../data/content';
import { cn } from '../lib/cn';
import { SITE, telHref, waHref } from '../lib/site';

// ---------------------------------------------------------------------------
// Why QMC (light, workshop tools faded into the background)
// AUTOGEAR's principle cards: six numbered cards, one highlighted.
// ---------------------------------------------------------------------------
/** One icon per WHY card, in the same order. */
const WHY_ICONS = [CarFront, Timer, BadgeCheck, ShieldCheck, SprayCan, ReceiptText];

export function Why() {
  return (
    <section className="section-y relative overflow-hidden bg-paper-2 text-ink">
      <FadedImage
        src="/images/bg-wrenches.jpg"
        position="50% 40%"
        opacity={0.5}
        blend="multiply"
        mask="linear-gradient(to bottom, black 0%, transparent 55%)"
        className="h-[620px]"
      />
      <div className="wrap relative">
        <SectionHeading
          title="Quick turnaround."
          muted="No surprises."
          action={
            <div className="hidden sm:block">
            <CircularText
              text="QMC ANY CAR SERVICE • VERNA • GOA • "
              size={150}
              fontSize={13}
              fontWeight={700}
              letterSpacing={2}
              spinDuration={24}
              onHover="slowDown"
              className="font-sans text-ink"
            >
              <span className="display absolute inset-0 grid place-items-center text-[30px] text-ink">QMC</span>
            </CircularText>
            </div>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-3 md:mt-14 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {WHY.map((w, i) => {
            const on = i === 1;
            const Icon = WHY_ICONS[i];
            return (
              <Reveal key={w.title} delay={(i % 3) * 0.07}>
                <article
                  className={cn(
                    'flex h-full flex-col rounded-xl p-6 md:min-h-[240px] md:p-8',
                    on ? 'bg-amber text-ink' : 'border border-ink/10 bg-white/85 backdrop-blur-[2px]',
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className={cn('display text-[22px]', on ? 'text-ink' : 'text-ink/35')}>0{i + 1}</span>
                    <span className={cn('grid h-12 w-12 place-items-center rounded-lg md:h-14 md:w-14', on ? 'bg-ink text-amber' : 'bg-ink/[0.06] text-ink')}>
                      <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="display mt-auto pt-5 text-[30px] md:pt-8 md:text-[32px]">{w.title}</h3>
                  <p className={cn('mt-3 text-[15px] leading-relaxed', on ? 'text-ink/75' : 'text-ink/60')}>{w.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Reviews (dark): a Google Reviews widget. Count only, no score or stars,
// because the cards quote reviews without their individual ratings.
// ---------------------------------------------------------------------------
function GoogleG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.8l4-3Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
    </svg>
  );
}

export function Reviews() {
  const [api, setApi] = useState<CarouselApi>();
  const [snaps, setSnaps] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setSnaps(api.scrollSnapList());
      setCurrent(api.selectedScrollSnap());
    };
    sync();
    api.on('select', sync);
    api.on('reInit', sync);
    return () => {
      api.off('select', sync);
      api.off('reInit', sync);
    };
  }, [api]);

  const arrow = 'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-white/50 hover:bg-white/5';

  return (
    <section id="reviews" className="dark section-y bg-ink">
      <div className="wrap">
        <SectionHeading tone="dark" title="Straight from" muted="Google." />

        <Reveal className="mt-10 md:mt-12">
          <div className="rounded-xl border border-white/10 bg-ink-2 p-3 md:p-4">
            {/* Header card */}
            <div className="flex flex-col gap-5 rounded-lg bg-ink-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white">
                  <GoogleG size={24} />
                </span>
                <div className="leading-tight">
                  <div className="text-[18px] font-semibold text-white">Google Reviews</div>
                  <a href={SITE.reviewsUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-[14px] text-white/55 underline-offset-4 hover:text-white hover:underline">
                    {SITE.reviewsCount} reviews · QMC Any Car Service, Verna
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a href={SITE.reviewsUrl} target="_blank" rel="noreferrer" className="btn btn-line">
                  Read all reviews
                </a>
                <a href={SITE.writeReviewUrl} target="_blank" rel="noreferrer" className="btn btn-amber">
                  Write a review
                </a>
              </div>
            </div>

            {/* Carousel */}
            <Carousel setApi={setApi} opts={{ align: 'start', loop: false }} className="mt-3 md:mt-4">
              <CarouselContent className="-ml-3 md:-ml-4">
                {REVIEWS.map((r) => (
                  <CarouselItem key={r.name} className="basis-full pl-3 sm:basis-1/2 md:pl-4 lg:basis-1/3">
                    <figure className="flex h-full flex-col rounded-lg bg-ink-3 p-5 sm:p-6 md:p-7">
                      <blockquote className="text-[16px] leading-[1.6] text-white/85">“{r.text}”</blockquote>
                      <figcaption className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                        <span className="flex items-center gap-3">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-5 text-[15px] font-semibold text-white">{r.name[0]}</span>
                          <span className="leading-tight">
                            <span className="block text-[15px] font-semibold text-white">{r.name}</span>
                            <span className="mt-0.5 block text-[13px] text-white/45">{r.date ?? 'Google review'}</span>
                          </span>
                        </span>
                        <GoogleG size={18} />
                      </figcaption>
                    </figure>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="mt-4 flex items-center justify-between gap-4 px-1 pb-1 md:mt-5">
              <button type="button" aria-label="Previous reviews" onClick={() => api?.scrollPrev()} disabled={!api?.canScrollPrev()} className={cn(arrow, 'disabled:opacity-30')}>
                <ChevronLeft size={20} />
              </button>
              <div className="flex items-center gap-0.5" role="tablist" aria-label="Review pages">
                {snaps.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === current}
                    aria-label={`Show review page ${i + 1}`}
                    onClick={() => api?.scrollTo(i)}
                    className="group/dot grid h-6 min-w-4 place-items-center"
                  >
                    <span className={cn('block h-2 rounded-full transition-all', i === current ? 'w-6 bg-amber' : 'w-2 bg-white/25 group-hover/dot:bg-white/50')} />
                  </button>
                ))}
              </div>
              <button type="button" aria-label="Next reviews" onClick={() => api?.scrollNext()} disabled={!api?.canScrollNext()} className={cn(arrow, 'disabled:opacity-30')}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FAQ (light): Camber's call box beside boxed accordion items
// ---------------------------------------------------------------------------
export function Faq() {
  return (
    <section id="faq" className="section-y bg-paper text-ink">
      <div className="wrap grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Car care," muted="answered." />
          <Reveal delay={0.08}>
            <div className="dark mt-8 rounded-xl bg-ink p-6 text-white md:mt-10 md:p-8">
              <div className="display text-[30px]">Still have a question?</div>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">Talk to the workshop. {SITE.hours}.</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={telHref} className="btn btn-amber">
                  <PhoneIcon size={16} /> {SITE.phoneDisplay}
                </a>
                <a href={waHref('Hi QMC, I have a question about my car.')} target="_blank" rel="noreferrer" className="btn btn-line">
                  <WhatsAppIcon size={16} className="text-wa" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <Accordion type="single" collapsible defaultValue="faq-0" className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-lg border border-ink/10 bg-white px-5 last:border-b md:px-6 data-[state=open]:border-ink/25">
                <AccordionTrigger className="py-5 text-[17px] font-semibold leading-snug hover:no-underline md:text-[19px] [&>svg]:size-5 [&>svg]:text-ink">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[15.5px] leading-relaxed text-ink/65">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
