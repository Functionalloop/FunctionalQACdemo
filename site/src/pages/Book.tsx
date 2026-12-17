import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CarPhoto, WhatsAppIcon } from '../components/common';
import { MAKES, carPhoto } from '../data/cars';
import { AREAS, INSURERS, SERVICES, SLOTS, SYMPTOMS, serviceTitle } from '../data/content';
import { cn } from '../lib/cn';
import { dayLabel, firstName, formatReg, longDay, nextWorkingDays, parseYmd, ymd } from '../lib/format';
import { SITE, telHref, waHref } from '../lib/site';
import { jobsApi, useJob } from '../lib/store';
import type { Fuel, Job, ServiceId } from '../lib/types';

// ---------------------------------------------------------------------------
// Form model
// ---------------------------------------------------------------------------
interface Form {
  make: string;
  makeOther: boolean;
  model: string;
  fuel: Fuel | '';
  reg: string;
  services: ServiceId[];
  symptoms: string[];
  insurer: string;
  notes: string;
  area: string;
  address: string;
  landmark: string;
  date: string;
  slot: string;
  dropSame: boolean;
  dropAddress: string;
  name: string;
  phone: string;
  optIn: boolean;
}

const EMPTY: Form = {
  make: '',
  makeOther: false,
  model: '',
  fuel: '',
  reg: '',
  services: [],
  symptoms: [],
  insurer: '',
  notes: '',
  area: '',
  address: '',
  landmark: '',
  date: '',
  slot: '',
  dropSame: true,
  dropAddress: '',
  name: '',
  phone: '',
  optIn: true,
};

const FUELS: Fuel[] = ['Petrol', 'Diesel', 'CNG', 'EV'];
const STEP_TITLES = ['Your car', 'What it needs', 'Pickup', 'Your details'];
const BOOKABLE = SERVICES.filter((s) => s.id !== 'pickup');
const SLOT_HOURS: Record<string, [number, number]> = {
  '9 – 11 am': [9, 11],
  '11 am – 1 pm': [11, 13],
  '2 – 4 pm': [14, 16],
  '4 – 6 pm': [16, 18],
};

const tenDigits = (raw: string) => {
  const d = raw.replace(/\D/g, '');
  return d.length > 10 ? d.slice(-10) : d;
};
const phoneDisplay = (ten: string) => `${ten.slice(0, 5)} ${ten.slice(5)}`;

function slotOpen(date: string, slot: string) {
  const d = parseYmd(date);
  const now = new Date();
  if (ymd(d) !== ymd(now)) return true;
  return SLOT_HOURS[slot][0] > now.getHours() + 1;
}

/** Prefill from the URL: ?service=, plus ?name= and ?phone= from the home page's quick form. */
function initialForm(params: URLSearchParams): Form {
  const known = SERVICES.find((s) => s.id === params.get('service'));
  return {
    ...EMPTY,
    services: known && known.id !== 'pickup' ? [known.id] : [],
    name: (params.get('name') ?? '').slice(0, 60),
    phone: (params.get('phone') ?? '').replace(/[^\d +]/g, '').slice(0, 16),
  };
}

function validate(step: number, f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (step === 0) {
    if (!f.make.trim()) e.make = 'Choose the make';
    if (!f.model.trim()) e.model = 'Choose the model';
    if (!f.fuel) e.fuel = 'Choose the fuel type';
  }
  if (step === 1) {
    if (f.services.length === 0 && f.symptoms.length === 0) e.services = 'Pick a service, or tell us what feels wrong';
    if (f.services.includes('insurance') && !f.insurer) e.insurer = 'Choose your insurer';
  }
  if (step === 2) {
    if (!f.area.trim()) e.area = 'Where should we pick the car up?';
    if (f.address.trim().length < 6) e.address = 'Add the full pickup address';
    if (!f.date) e.date = 'Choose a day';
    if (!f.slot) e.slot = 'Choose a time slot';
    else if (f.date && !slotOpen(f.date, f.slot)) e.slot = 'That slot has passed. Choose a later one';
    if (!f.dropSame && f.dropAddress.trim().length < 6) e.dropAddress = 'Add the drop address';
  }
  if (step === 3) {
    if (f.name.trim().length < 2) e.name = 'Your name, please';
    if (!/^[6-9]\d{9}$/.test(tenDigits(f.phone))) e.phone = 'Enter a 10-digit mobile number';
  }
  return e;
}

// ---------------------------------------------------------------------------
// Small form parts
// ---------------------------------------------------------------------------
function Field({ label, hint, error, htmlFor, children }: { label: string; hint?: string; error?: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-[15.5px] font-semibold">
          {label}
        </label>
        {hint && <span className="text-[13px] text-ink/45">{hint}</span>}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-[13.5px] font-medium text-signal">
          {error}
        </p>
      )}
    </div>
  );
}

function Chip({ on, onClick, disabled, children, className }: { on: boolean; onClick: () => void; disabled?: boolean; children: ReactNode; className?: string }) {
  return (
    <button type="button" className={cn('opt', className)} aria-pressed={on} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

function Toggle({ id, on, onChange, children }: { id: string; on: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <Checkbox
        id={id}
        checked={on}
        onCheckedChange={(v) => onChange(v === true)}
        className="mt-0.5 size-5 rounded-[4px] border-ink/30 bg-white data-[state=checked]:border-ink data-[state=checked]:bg-ink data-[state=checked]:text-amber"
      />
      <label htmlFor={id} className="cursor-pointer text-[15px] leading-snug">
        {children}
      </label>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Booking page
// ---------------------------------------------------------------------------
export function Book() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [f, setF] = useState<Form>(() => initialForm(params));
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const errors: Partial<Record<keyof Form, string>> = tried ? validate(step, f) : {};
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  useEffect(() => {
    document.title = 'Book a free pickup · QMC Any Car Service';
  }, []);

  const days = useMemo(() => nextWorkingDays(7), []);
  const models = MAKES.find((m) => m.make === f.make)?.models ?? [];

  const go = (to: number) => {
    setTried(false);
    setStep(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const next = () => {
    const e = validate(step, f);
    if (Object.keys(e).length) {
      setTried(true);
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[role="alert"]')?.closest('div')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }
    if (step < 3) return go(step + 1);
    const ten = tenDigits(f.phone);
    const job = jobsApi.create({
      customer: { name: f.name.trim(), phone: phoneDisplay(ten), whatsappOptIn: f.optIn },
      car: { make: f.make.trim(), model: f.model.trim(), fuel: f.fuel as Fuel, reg: f.reg.trim() ? formatReg(f.reg) : undefined },
      services: f.services,
      symptoms: f.symptoms,
      notes: f.notes.trim() || undefined,
      pickup: {
        date: f.date,
        slot: f.slot,
        area: f.area.trim(),
        address: f.address.trim(),
        landmark: f.landmark.trim() || undefined,
        dropSame: f.dropSame,
        dropAddress: f.dropSame ? undefined : f.dropAddress.trim(),
      },
      insurance: f.services.includes('insurance') ? { insurer: f.insurer } : undefined,
    });
    navigate(`/book/confirmed/${job.id}`);
  };

  return (
    <section className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-8 md:px-8 md:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0">
            <h1 className="h-section">
              Book a free pickup. <span className="text-ink/35">About two minutes.</span>
            </h1>

            <ol className="mt-7 grid grid-cols-4 gap-2 md:mt-9">
              {STEP_TITLES.map((t, i) => (
                <li key={t}>
                  <button type="button" disabled={i > step} onClick={() => i < step && go(i)} className="w-full py-2 text-left disabled:cursor-default">
                    <span className="block h-1 overflow-hidden bg-ink/10">
                      <motion.span className={cn('block h-full', i < step ? 'bg-ink' : 'bg-amber')} initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.4 }} />
                    </span>
                    <span className={cn('mt-2.5 block text-[13px] font-medium', i === step ? 'text-ink' : 'text-ink/45')}>
                      <span className="display text-[16px]">0{i + 1}</span>
                      <span className="hidden sm:inline"> {t}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
              className="mt-8"
            >
              <div className="card-paper p-5 sm:p-6 md:p-9">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="space-y-9">
                    {step === 0 && (
                      <>
                        <h2 className="display text-[38px]">Your car</h2>
                        <Field label="Make" error={errors.make}>
                          <div className="flex flex-wrap gap-2">
                            {MAKES.map((m) => (
                              <Chip key={m.make} on={!f.makeOther && f.make === m.make} onClick={() => setF((p) => ({ ...p, make: m.make, makeOther: false, model: '' }))}>
                                {m.make}
                              </Chip>
                            ))}
                            <Chip on={f.makeOther} onClick={() => setF((p) => ({ ...p, make: '', model: '', makeOther: true }))}>
                              Other
                            </Chip>
                          </div>
                        </Field>

                        {f.makeOther ? (
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field label="Make" htmlFor="make">
                              <input id="make" className={cn('field', errors.make && 'field-error')} placeholder="e.g. Datsun" value={f.make} onChange={(e) => set('make', e.target.value)} aria-invalid={!!errors.make} />
                            </Field>
                            <Field label="Model" htmlFor="model" error={errors.model}>
                              <input id="model" className={cn('field', errors.model && 'field-error')} placeholder="e.g. redi-GO" value={f.model} onChange={(e) => set('model', e.target.value)} aria-invalid={!!errors.model} />
                            </Field>
                          </div>
                        ) : (
                          f.make && (
                            <Field label="Model" error={errors.model}>
                              <div className="flex flex-wrap gap-2">
                                {models.map((m) => (
                                  <Chip key={m} on={f.model === m} onClick={() => set('model', m)}>
                                    {m}
                                  </Chip>
                                ))}
                              </div>
                            </Field>
                          )
                        )}

                        {f.make && f.model && carPhoto(f.make, f.model) && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 rounded-lg bg-paper p-3">
                            <CarPhoto make={f.make} model={f.model} className="h-20 w-32 shrink-0" rounded="rounded-md" />
                            <div>
                              <div className="text-[13px] text-ink/50">Selected</div>
                              <div className="text-[18px] font-semibold">
                                {f.make} {f.model}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        <Field label="Fuel" error={errors.fuel}>
                          <div className="flex flex-wrap gap-2">
                            {FUELS.map((x) => (
                              <Chip key={x} on={f.fuel === x} onClick={() => set('fuel', x)}>
                                {x}
                              </Chip>
                            ))}
                          </div>
                        </Field>

                        <Field label="Registration number" hint="Optional" htmlFor="reg">
                          <input
                            id="reg"
                            className="field mono max-w-[280px] uppercase tracking-[0.06em]"
                            placeholder="GA 08 H 5402"
                            value={f.reg}
                            onChange={(e) => set('reg', e.target.value.toUpperCase())}
                            onBlur={() => f.reg && set('reg', formatReg(f.reg))}
                            autoComplete="off"
                          />
                        </Field>
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <h2 className="display text-[38px]">What does it need?</h2>
                        <Field label="Services" hint="Pick one or more" error={errors.services}>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {BOOKABLE.map((s) => {
                              const on = f.services.includes(s.id);
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  aria-pressed={on}
                                  onClick={() => set('services', toggle(f.services, s.id))}
                                  className={cn(
                                    'flex items-start gap-3.5 rounded-md border p-4 text-left transition',
                                    on ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink/40',
                                  )}
                                >
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-[15.5px] font-semibold">{s.title}</span>
                                    <span className={cn('mt-0.5 block text-[13px] leading-snug', on ? 'text-white/60' : 'text-ink/55')}>{s.covers.slice(0, 3).join(' · ')}</span>
                                  </span>
                                  <span aria-hidden="true" className={cn('mt-1 h-3 w-3 shrink-0 border', on ? 'border-amber bg-amber' : 'border-ink/25')} />
                                </button>
                              );
                            })}
                          </div>
                        </Field>

                        {f.services.includes('insurance') && (
                          <Field label="Your insurer" htmlFor="insurer" error={errors.insurer}>
                            <Select value={f.insurer} onValueChange={(v) => set('insurer', v)}>
                              <SelectTrigger
                                id="insurer"
                                aria-invalid={!!errors.insurer}
                                className={cn('h-12 w-full max-w-[360px] rounded-md border-ink/16 bg-white px-4 text-[15px] shadow-none data-[size=default]:h-12', errors.insurer && 'border-signal')}
                              >
                                <SelectValue placeholder="Choose…" />
                              </SelectTrigger>
                              <SelectContent>
                                {INSURERS.map((i) => (
                                  <SelectItem key={i} value={i}>
                                    {i}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </Field>
                        )}

                        <Field label="Anything feel wrong?" hint="Optional">
                          <div className="flex flex-wrap gap-2">
                            {SYMPTOMS.map((s) => (
                              <Chip key={s} on={f.symptoms.includes(s)} onClick={() => set('symptoms', toggle(f.symptoms, s))}>
                                {s}
                              </Chip>
                            ))}
                          </div>
                        </Field>

                        <Field label="Notes for the workshop" hint="Optional" htmlFor="notes">
                          <textarea id="notes" className="field" rows={3} placeholder="e.g. Rattle from the front left over bumps" value={f.notes} onChange={(e) => set('notes', e.target.value)} />
                        </Field>
                        <p className="text-[14px] text-ink/60">Pick-up & drop is free with every booking.</p>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <h2 className="display text-[38px]">Pickup</h2>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_1fr]">
                          <Field label="Area" htmlFor="area" error={errors.area}>
                            <input id="area" list="areas" className={cn('field', errors.area && 'field-error')} placeholder="e.g. Margao" value={f.area} onChange={(e) => set('area', e.target.value)} aria-invalid={!!errors.area} autoComplete="address-level2" />
                            <datalist id="areas">
                              {AREAS.map((a) => (
                                <option key={a} value={a} />
                              ))}
                            </datalist>
                          </Field>
                          <Field label="Landmark" hint="Optional" htmlFor="landmark">
                            <input id="landmark" className="field" placeholder="e.g. Near the church" value={f.landmark} onChange={(e) => set('landmark', e.target.value)} />
                          </Field>
                        </div>
                        <Field label="Pickup address" htmlFor="address" error={errors.address}>
                          <textarea id="address" rows={2} className={cn('field', errors.address && 'field-error')} placeholder="House / flat, street" value={f.address} onChange={(e) => set('address', e.target.value)} aria-invalid={!!errors.address} autoComplete="street-address" />
                        </Field>

                        <Field label="Day" error={errors.date}>
                          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                            {days.map(({ date, closed }) => {
                              const v = ymd(date);
                              const label = dayLabel(date);
                              const named = label === 'Today' || label === 'Tomorrow';
                              return (
                                <button
                                  key={v}
                                  type="button"
                                  disabled={closed}
                                  aria-pressed={f.date === v}
                                  onClick={() => setF((p) => ({ ...p, date: v, slot: p.slot && slotOpen(v, p.slot) ? p.slot : '' }))}
                                  className={cn(
                                    'flex min-w-[84px] shrink-0 flex-col items-center rounded-md border px-3 py-3 transition',
                                    f.date === v ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink/40',
                                    closed && 'cursor-not-allowed opacity-40',
                                  )}
                                >
                                  <span className="text-[12.5px] opacity-60">{named ? label : date.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                                  <span className="display mt-1 text-[30px]">{date.getDate()}</span>
                                  <span className="text-[12px] opacity-60">{closed ? 'Closed' : date.toLocaleDateString('en-IN', { month: 'short' })}</span>
                                </button>
                              );
                            })}
                          </div>
                        </Field>

                        <Field label="Time slot" error={errors.slot}>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {SLOTS.map((s) => (
                              <Chip key={s} on={f.slot === s} disabled={!!f.date && !slotOpen(f.date, s)} onClick={() => set('slot', s)} className="justify-center">
                                {s}
                              </Chip>
                            ))}
                          </div>
                        </Field>

                        <div className="space-y-4 rounded-lg bg-paper p-4">
                          <Toggle id="drop-same" on={f.dropSame} onChange={(v) => set('dropSame', v)}>
                            Drop it back at the same address
                          </Toggle>
                          {!f.dropSame && (
                            <Field label="Drop address" htmlFor="drop" error={errors.dropAddress}>
                              <textarea id="drop" rows={2} className={cn('field', errors.dropAddress && 'field-error')} placeholder="Where should we bring it back?" value={f.dropAddress} onChange={(e) => set('dropAddress', e.target.value)} aria-invalid={!!errors.dropAddress} />
                            </Field>
                          )}
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <h2 className="display text-[38px]">Your details</h2>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <Field label="Name" htmlFor="name" error={errors.name}>
                            <input id="name" className={cn('field', errors.name && 'field-error')} placeholder="Full name" value={f.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} autoComplete="name" />
                          </Field>
                          <Field label="WhatsApp number" htmlFor="phone" error={errors.phone}>
                            <div className="relative">
                              <span className="mono pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-ink/50">+91</span>
                              <input
                                id="phone"
                                inputMode="tel"
                                className={cn('field mono pl-14 tracking-[0.04em]', errors.phone && 'field-error')}
                                placeholder="98xxx xxxxx"
                                value={f.phone}
                                onChange={(e) => set('phone', e.target.value)}
                                aria-invalid={!!errors.phone}
                                autoComplete="tel-national"
                              />
                            </div>
                          </Field>
                        </div>
                        <Toggle id="opt-in" on={f.optIn} onChange={(v) => set('optIn', v)}>
                          Send me booking and repair updates on WhatsApp <span className="text-ink/50">(recommended)</span>
                        </Toggle>

                        <div className="rounded-lg border border-ink/10 bg-paper p-5">
                          <h3 className="display text-[24px]">Your booking</h3>
                          <dl className="mt-4 grid grid-cols-1 gap-4 text-[14.5px] sm:grid-cols-3">
                            <Summary label="Car" onEdit={() => go(0)}>
                              {f.make} {f.model}
                              <span className="block text-ink/50">
                                {f.fuel}
                                {f.reg && ` · ${formatReg(f.reg)}`}
                              </span>
                            </Summary>
                            <Summary label="Needs" onEdit={() => go(1)}>
                              {[...f.services.map(serviceTitle), ...f.symptoms].join(', ')}
                            </Summary>
                            <Summary label="Pickup" onEdit={() => go(2)}>
                              {f.date && longDay(f.date)}
                              <span className="block text-ink/50">
                                {f.slot} · {f.area}
                              </span>
                            </Summary>
                          </dl>
                        </div>
                        <p className="text-[13px] leading-relaxed text-ink/50">
                          We use your number only for this booking. Prefer a call? Ring us on{' '}
                          <a className="font-semibold text-ink underline underline-offset-2" href={telHref}>
                            {SITE.phoneDisplay}
                          </a>
                          .
                        </p>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex items-center justify-between gap-3 border-t border-ink/10 bg-paper/[0.97] px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:static md:pb-0 md:pt-0 md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0">
                {step > 0 ? (
                  <button type="button" onClick={() => go(step - 1)} className="btn btn-line-ink">
                    Back
                  </button>
                ) : (
                  <a href={waHref('Hi QMC, I would like to book a pickup.')} target="_blank" rel="noreferrer" className="btn btn-line-ink">
                    <WhatsAppIcon size={17} className="text-wa-deep" /> <span className="hidden sm:inline">Book on</span> WhatsApp
                  </a>
                )}
                <button type="submit" className={cn('btn btn-lg', step === 3 ? 'btn-amber' : 'btn-ink')}>
                  {step === 3 ? 'Confirm free pickup' : 'Continue'}
                </button>
              </div>
            </form>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h2 className="display text-[28px]">What you get</h2>
              <ol className="mt-5 border-t border-ink/10 text-[14.5px] text-ink/70">
                {['Free doorstep pick-up & drop', 'A fair quote before any work starts', 'A WhatsApp at every stage'].map((t, i) => (
                  <li key={t} className="flex items-baseline gap-3 border-b border-ink/10 py-2.5">
                    <span className="display text-[16px] text-ink">0{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Summary({ label, onEdit, children }: { label: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div>
      <dt className="flex items-center justify-between">
        <span className="text-[13px] text-ink/50">{label}</span>
        <button type="button" onClick={onEdit} className="text-[12.5px] font-semibold text-ink/60 underline underline-offset-2 hover:text-ink">
          Edit
        </button>
      </dt>
      <dd className="mt-1.5 font-medium leading-snug">{children}</dd>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Confirmation
// ---------------------------------------------------------------------------
function icsFor(job: Job) {
  const [from, to] = SLOT_HOURS[job.pickup.slot] ?? [9, 11];
  const day = job.pickup.date.replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//QMC Any Car Service//Pickup (concept)//EN',
    'BEGIN:VEVENT',
    `UID:${job.id}@qmc-concept`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${day}T${String(from).padStart(2, '0')}0000`,
    `DTEND:${day}T${String(to).padStart(2, '0')}0000`,
    `SUMMARY:${esc(`QMC pickup · ${job.car.make} ${job.car.model}`)}`,
    `LOCATION:${esc(job.pickup.address || job.pickup.area)}`,
    `DESCRIPTION:${esc(`Job ${job.id}. The driver calls 30 minutes before arriving. Questions: ${SITE.phoneDisplay}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function BookConfirmed() {
  const { jobId } = useParams();
  const job = useJob(jobId);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Pickup booked · QMC Any Car Service';
  }, []);

  const icsHref = useMemo(() => (job ? URL.createObjectURL(new Blob([icsFor(job)], { type: 'text/calendar' })) : ''), [job]);
  useEffect(() => () => URL.revokeObjectURL(icsHref), [icsHref]);

  if (!job) {
    return (
      <section className="bg-paper py-32 text-center text-ink">
        <h1 className="display text-[64px]">Booking not found</h1>
        <p className="mt-4 text-ink/60">This link may be from another device. Bookings in this concept are stored in your browser.</p>
        <Link to="/book" className="btn btn-ink mt-8">
          Book a pickup
        </Link>
      </section>
    );
  }

  const d = dayLabel(job.pickup.date);
  const when = d === 'Today' ? 'today' : d === 'Tomorrow' ? 'tomorrow' : `on ${d}`;

  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-12 md:px-8 lg:pt-16">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="display text-[clamp(52px,7vw,108px)]">
            Pickup booked. <span className="text-ink/35">See you {when}, {firstName(job.customer.name)}.</span>
          </motion.h1>
          <p className="lede mt-6 max-w-[560px] text-ink/65">
            {job.customer.whatsappOptIn
              ? 'We’ve sent the confirmation to your WhatsApp. Our driver calls 30 minutes before arriving, and every update after that lands in the same chat.'
              : 'Save your Job ID to track your car here. Our driver calls 30 minutes before arriving.'}
          </p>

          <div className="mt-8 inline-flex items-center gap-5 rounded-lg border border-ink/15 bg-white py-4 pl-5 pr-4">
            <div>
              <div className="text-[13px] text-ink/50">Job ID</div>
              <div className="mono mt-1 text-[26px] font-semibold tracking-[0.02em]">{job.id}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(job.id).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1600);
                });
              }}
              className="btn btn-line-ink btn-sm min-w-[84px]"
              aria-label="Copy Job ID"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2">
            <div className="flex items-center gap-4 bg-white p-5">
              <CarPhoto make={job.car.make} model={job.car.model} className="h-16 w-24 shrink-0" rounded="rounded-md" />
              <div>
                <dt className="text-[13px] text-ink/50">Car</dt>
                <dd className="mt-1 font-semibold">
                  {job.car.make} {job.car.model}
                  <span className="block text-[13.5px] font-normal text-ink/55">
                    {job.car.fuel}
                    {job.car.reg && ` · ${job.car.reg}`}
                  </span>
                </dd>
              </div>
            </div>
            <div className="bg-white p-5">
              <dt className="text-[13px] text-ink/50">Needs</dt>
              <dd className="mt-1 font-semibold leading-snug">{[...job.services.map(serviceTitle), ...job.symptoms].join(', ') || 'General check-up'}</dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-[13px] text-ink/50">Pickup</dt>
              <dd className="mt-1 font-semibold">
                {longDay(job.pickup.date)} · {job.pickup.slot}
                <span className="mt-0.5 block text-[13.5px] font-normal text-ink/55">{job.pickup.address}</span>
              </dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-[13px] text-ink/50">Drop</dt>
              <dd className="mt-1 font-semibold">{job.pickup.dropSame ? 'Same address' : job.pickup.dropAddress}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to={`/track/${job.id}`} className="btn btn-ink btn-lg">
              Track my car
            </Link>
            <a href={icsHref} download={`${job.id}-pickup.ics`} className="btn btn-line-ink btn-lg">
              Add to calendar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
