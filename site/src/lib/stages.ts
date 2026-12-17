import { dayLabel, firstName, rupees, timeLabel } from './format';
import type { EstimateItem, Job, ServiceId, Stage, WaMessage } from './types';

export interface StageDef {
  id: Stage;
  label: string;
  short: string;
  staffAction: string;
  template: string;
  blurb: string;
  insuranceOnly?: boolean;
}

export const STAGES: StageDef[] = [
  { id: 'booked', label: 'Pickup booked', short: 'Booked', staffAction: 'Confirm booking', template: 'pickup_booked', blurb: 'Slot confirmed. Our driver calls 30 minutes before.' },
  { id: 'pickup', label: 'Picked up', short: 'Picked up', staffAction: 'Mark picked up', template: 'car_picked_up', blurb: 'On its way to the Verna workshop.' },
  { id: 'inspection', label: 'Inspected · quote sent', short: 'Inspection', staffAction: 'Send estimate', template: 'estimate_ready', blurb: 'A fair quote on WhatsApp. Nothing starts until you approve.' },
  { id: 'claim', label: 'Insurance claim registered', short: 'Claim', staffAction: 'Register claim', template: 'claim_registered', blurb: 'We register the claim and do the paperwork.', insuranceOnly: true },
  { id: 'repair', label: 'In repair', short: 'In repair', staffAction: 'Start work', template: 'work_started', blurb: 'Work under way, with an expected ready time.' },
  { id: 'qc', label: 'Quality check & wash', short: 'QC & wash', staffAction: 'Move to QC', template: 'quality_check', blurb: 'Final checks, then a wash.' },
  { id: 'ready', label: 'Ready · out for drop', short: 'Ready', staffAction: 'Mark ready', template: 'car_ready', blurb: 'Final bill on WhatsApp, drop slot confirmed.' },
  { id: 'delivered', label: 'Delivered', short: 'Delivered', staffAction: 'Mark delivered', template: 'delivered_review', blurb: 'Back at your door.' },
];

export const stageDef = (id: Stage) => STAGES.find((s) => s.id === id)!;

export function stagesFor(job: Pick<Job, 'insurance'>) {
  return STAGES.filter((s) => !s.insuranceOnly || !!job.insurance);
}

export function stageIndex(job: Job, stage: Stage = job.stage) {
  return stagesFor(job).findIndex((s) => s.id === stage);
}

export function nextStage(job: Job): Stage | null {
  const list = stagesFor(job);
  const i = list.findIndex((s) => s.id === job.stage);
  return i >= 0 && i < list.length - 1 ? list[i + 1].id : null;
}

/** True when the job is waiting on the customer to approve the estimate. */
export function awaitingApproval(job: Job) {
  return job.stage === 'inspection' && !!job.estimate && !job.estimate.approved;
}

// ---------------------------------------------------------------------------
// Sample estimate lines (demo figures only; labelled "Sample" in the UI)
// ---------------------------------------------------------------------------
const ESTIMATE_LIBRARY: Record<ServiceId, EstimateItem[]> = {
  periodic: [
    { label: 'Engine oil & oil filter', amount: 3450, status: 'needed' },
    { label: 'Air & cabin filter', amount: 1250, status: 'soon' },
    { label: 'Front brake pads', amount: 2600, status: 'soon' },
    { label: 'Coolant & washer top-up', amount: 350, status: 'needed' },
  ],
  repairs: [
    { label: 'Clutch plate & pressure plate', amount: 8900, status: 'needed' },
    { label: 'Front suspension link', amount: 2100, status: 'soon' },
  ],
  bodyshop: [
    { label: 'Rear bumper dent & paint', amount: 5600, status: 'needed' },
    { label: 'Left door scratch & paint', amount: 3900, status: 'needed' },
  ],
  insurance: [
    { label: 'Front bumper replacement', amount: 12800, status: 'needed', covered: true },
    { label: 'Headlamp assembly', amount: 8400, status: 'needed', covered: true },
    { label: 'Compulsory deductible', amount: 1000, status: 'needed' },
  ],
  alignment: [{ label: 'Wheel alignment & balancing', amount: 1200, status: 'needed' }],
  polishing: [{ label: 'Polish, wax & interior vacuum', amount: 2900, status: 'needed' }],
  tyres: [
    { label: 'Battery replacement', amount: 5200, status: 'needed' },
    { label: 'Tyre rotation & pressure check', amount: 400, status: 'ok' },
  ],
  pickup: [],
};

export function estimateFor(job: Pick<Job, 'services' | 'insurance'>): EstimateItem[] {
  const ids = new Set(job.services);
  if (job.insurance) ids.add('insurance');
  const items: EstimateItem[] = [];
  for (const id of ids) {
    for (const item of ESTIMATE_LIBRARY[id]) {
      if (!items.some((i) => i.label === item.label)) items.push(item);
    }
  }
  if (items.length === 0) items.push({ label: 'General check-up', amount: 950, status: 'needed' });
  items.push({ label: 'Pick-up & drop', amount: 0, status: 'ok' });
  return items;
}

export const payable = (items: EstimateItem[]) => items.filter((i) => !i.covered).reduce((s, i) => s + i.amount, 0);
export const covered = (items: EstimateItem[]) => items.filter((i) => i.covered).reduce((s, i) => s + i.amount, 0);

/** Ready by 5:30 pm today if work starts before 1 pm, else tomorrow (Mon–Sat). */
export function etaFrom(at: Date) {
  const eta = new Date(at);
  if (at.getHours() >= 13) eta.setDate(eta.getDate() + 1);
  if (eta.getDay() === 0) eta.setDate(eta.getDate() + 1);
  eta.setHours(17, 30, 0, 0);
  return eta;
}

export function etaLabel(iso: string) {
  const d = dayLabel(iso);
  return `${d === 'Today' || d === 'Tomorrow' ? d.toLowerCase() : d}, ${timeLabel(iso)}`;
}

// ---------------------------------------------------------------------------
// WhatsApp templates (business-initiated, one per stage)
// ---------------------------------------------------------------------------
let msgSeq = 0;
const mid = () => `m${Date.now().toString(36)}${(msgSeq++).toString(36)}`;

export function carName(job: Pick<Job, 'car'>) {
  return job.car.model;
}

export function buildMessage(job: Job, stage: Stage, at: Date): WaMessage {
  const first = firstName(job.customer.name);
  const car = carName(job);
  const base = { id: mid(), at: at.toISOString(), from: 'qmc' as const, template: stageDef(stage).template };

  switch (stage) {
    case 'booked':
      return {
        ...base,
        text: `Hi ${first}, your free pickup is booked ✅\n\n🗓 ${dayLabel(job.pickup.date)} · ${job.pickup.slot}\n📍 ${job.pickup.area}\n🚗 ${job.car.make} ${job.car.model}\n\nOur driver will call you 30 min before arriving.\nJob ID: *${job.id}*`,
        buttons: ['Track my car', 'Reschedule'],
      };
    case 'pickup':
      return {
        ...base,
        text: `Your ${car} was picked up at ${timeLabel(base.at)} and is on its way to our Verna workshop 🚗\n\nWe'll message you here as soon as the inspection is done.`,
        buttons: ['Track my car'],
      };
    case 'inspection': {
      const items = job.estimate?.items ?? estimateFor(job);
      const lines = items
        .filter((i) => i.amount > 0)
        .map((i) => `• ${i.label}${i.covered ? ' (cashless)' : ''}: ${rupees(i.amount)}`)
        .join('\n');
      const total = payable(items);
      const insured = items.some((i) => i.covered);
      return {
        ...base,
        text: `Inspection done on your ${car} 🔍\n\n${lines}\n\n${insured ? `Your share: *${rupees(total)}*. The rest is cashless through ${job.insurance?.insurer ?? 'your insurer'}.` : `Estimate: *${rupees(total)}*`}\n\nNothing starts until you approve.`,
        buttons: ['Approve estimate', 'Call me'],
      };
    }
    case 'claim':
      return {
        ...base,
        text: `Claim registered with ${job.insurance?.insurer ?? 'your insurer'} ✅\n\nSurveyor visit: ${dayLabel(new Date(at.getTime() + 20 * 3600e3))}. We'll handle the paperwork and keep you posted here.`,
      };
    case 'repair':
      return {
        ...base,
        text: `Thanks, ${first}. Work has started on your ${car} 🔧\n\nExpected ready: *${job.eta ? etaLabel(job.eta) : etaLabel(etaFrom(at).toISOString())}*`,
        buttons: ['Track my car'],
      };
    case 'qc':
      return {
        ...base,
        text: `Repairs done ✅ Your ${car} is now in final quality check and wash.`,
      };
    case 'ready': {
      const total = payable(job.estimate?.items ?? estimateFor(job));
      return {
        ...base,
        text: `Good news, ${first}! Your ${car} is ready 🎉\n\nWe'll drop it at ${job.pickup.dropSame ? job.pickup.area : 'your drop address'} by ${timeLabel(new Date(at.getTime() + 75 * 60e3).toISOString())}.\nFinal bill: *${rupees(total)}*`,
        buttons: ['View bill', 'Call me'],
      };
    }
    case 'delivered':
      return {
        ...base,
        text: `Delivered. Thank you for choosing QMC, ${first} 🙏\n\nHow did we do? A quick Google review helps a lot.`,
        buttons: ['Leave a review'],
      };
  }
}

export function customerReply(text: string, at: Date): WaMessage {
  return { id: mid(), at: at.toISOString(), from: 'customer', text };
}

/** Move a job to `stage`, appending history and the stage's WhatsApp message. Pure. */
export function applyStage(job: Job, stage: Stage, at: Date): Job {
  let next: Job = { ...job, stage, history: [...job.history, { stage, at: at.toISOString() }] };
  if (stage === 'inspection') next.estimate = { items: estimateFor(job), approved: false };
  if (stage === 'repair' && !next.eta) next.eta = etaFrom(at).toISOString();
  if (next.customer.whatsappOptIn) next = { ...next, messages: [...next.messages, buildMessage(next, stage, at)] };
  return next;
}

/** Customer taps "Approve estimate": reply bubble, then the next stage starts. Pure. */
export function applyApproval(job: Job, at: Date): Job {
  if (!awaitingApproval(job)) return job;
  let next: Job = {
    ...job,
    estimate: { ...job.estimate!, approved: true, approvedAt: at.toISOString() },
    messages: [...job.messages, customerReply('Approve estimate', at)],
  };
  const to = nextStage(next);
  if (to) next = applyStage(next, to, new Date(at.getTime() + 60e3));
  return next;
}
