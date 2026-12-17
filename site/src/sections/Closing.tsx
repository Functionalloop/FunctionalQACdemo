import { Phone as PhoneIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Monogram } from '../components/Brand';
import { FadedImage, Reveal, WhatsAppIcon } from '../components/common';
import { SERVICES } from '../data/content';
import { SITE, telHref, waHref } from '../lib/site';

// ---------------------------------------------------------------------------
// Final CTA: an amber duotone photo band with a quick booking card (AUTOGEAR)
// ---------------------------------------------------------------------------
function QuickBook() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('periodic');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ service });
    if (name.trim()) q.set('name', name.trim());
    if (phone.trim()) q.set('phone', phone.trim());
    navigate(`/book?${q.toString()}`);
  };

  const field = 'h-12 rounded-md border-ink/15 bg-white px-4 text-[16px] shadow-none md:text-[15px] focus-visible:border-ink focus-visible:ring-amber/50';

  return (
    <form onSubmit={submit} className="rounded-xl bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(10,10,10,0.45)] md:p-8">
      <div className="display text-[30px] md:text-[34px]">Book a free pickup</div>
      <p className="mt-1.5 text-[14.5px] text-ink/55">Start here. You’ll pick the car and the slot next.</p>
      <div className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="qb-name" className="text-[13.5px] font-semibold">Your name</Label>
          <Input id="qb-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Pooja Naik" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="qb-phone" className="text-[13.5px] font-semibold">Mobile (WhatsApp)</Label>
          <Input id="qb-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98xxx xxxxx" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="qb-service" className="text-[13.5px] font-semibold">What does it need?</Label>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger id="qb-service" className={`${field} w-full data-[size=default]:h-12`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <button type="submit" className="btn btn-ink btn-lg mt-6 w-full">
        Continue booking
      </button>
    </form>
  );
}

export function FinalCta() {
  return (
    <section className="section-y relative overflow-hidden bg-amber text-ink">
      <FadedImage
        src="/images/cta-goa.jpg"
        position="62% 50%"
        opacity={0.55}
        blend="multiply"
        mask="linear-gradient(to left, black 30%, transparent 85%)"
        className="left-auto w-full lg:w-[70%]"
      />
      <div className="wrap relative grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
        <Reveal>
          <h2 className="display text-[clamp(52px,7vw,112px)]">
            Ready to <span className="whitespace-nowrap">re-discover</span> <span className="whitespace-nowrap">worry-free</span> driving?
          </h2>
          <div className="btn-row mt-10">
            <Link to="/book" className="btn btn-ink btn-lg">
              Book free pickup
            </Link>
            <a href={telHref} className="btn btn-line-ink btn-lg">
              <PhoneIcon size={17} /> Call {SITE.phoneDisplay}
            </a>
            <a href={waHref('Hi QMC, I need help with my car.')} target="_blank" rel="noreferrer" className="btn btn-line-ink btn-lg">
              <WhatsAppIcon size={17} /> WhatsApp
            </a>
          </div>
          <p className="mt-8 text-[15px] font-medium text-ink/75">
            Broken down? Emergency roadside assistance on{' '}
            <a href={telHref} className="font-semibold text-ink underline underline-offset-4">
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <QuickBook />
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Contact (dark)
// ---------------------------------------------------------------------------
export function Contact() {
  return (
    <section id="contact" className="dark section-y relative bg-ink">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <h2 className="h-section text-white">
            Verna Industrial <span className="text-white/40">Estate, Goa.</span>
          </h2>
          <dl className="mt-8 border-t border-white/12 text-[16px] md:mt-10">
            <div className="grid grid-cols-[88px_1fr] gap-4 md:grid-cols-[110px_1fr] border-b border-white/12 py-4">
              <dt className="text-white/45">Address</dt>
              <dd>
                <address className="not-italic leading-relaxed text-white/85">
                  {SITE.addressLines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </address>
              </dd>
            </div>
            <div className="grid grid-cols-[88px_1fr] gap-4 md:grid-cols-[110px_1fr] border-b border-white/12 py-4">
              <dt className="text-white/45">Hours</dt>
              <dd className="text-white/85">{SITE.hours}</dd>
            </div>
            <div className="grid grid-cols-[88px_1fr] gap-4 md:grid-cols-[110px_1fr] border-b border-white/12 py-4">
              <dt className="text-white/45">Phone</dt>
              <dd>
                <a href={telHref} className="font-semibold text-white hover:text-amber">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <div className="btn-row mt-10">
            <a href={SITE.directionsUrl} target="_blank" rel="noreferrer" className="btn btn-amber">
              Get directions
            </a>
            <a href={telHref} className="btn btn-line">
              <PhoneIcon size={16} /> Call
            </a>
            <a href={waHref('Hi QMC, I need help with my car.')} target="_blank" rel="noreferrer" className="btn btn-line">
              <WhatsAppIcon size={17} className="text-wa" /> WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-ink-3 lg:aspect-auto lg:h-full lg:min-h-[480px]">
            <iframe
              title="Map: QMC Any Car Service, Verna Industrial Estate"
              src={SITE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.9)_contrast(0.92)_brightness(0.95)]"
            />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(100%+6px)]">
              <div className="flex items-center gap-2 rounded-md bg-amber py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold text-ink">
                <Monogram size={24} /> QMC Any Car Service
              </div>
              <div className="mx-auto h-3 w-[2px] bg-amber" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
