import { useSyncExternalStore } from 'react';
import { ymd } from './format';
import { applyApproval, applyStage, awaitingApproval, nextStage, stagesFor } from './stages';
import type { Fuel, Job, NewJobInput, ServiceId, Stage } from './types';

// Demo data lives in localStorage and syncs across tabs (track page + workshop board side by side).
const KEY = 'qmc-concept-jobs-v3';
const CHANNEL = 'qmc-concept';

interface State {
  jobs: Job[];
  seq: number;
}

const listeners = new Set<() => void>();
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL) : null;
// Assigned at the end of the module, once the seed data below is initialised.
let state: State;

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      if (Array.isArray(parsed.jobs) && typeof parsed.seq === 'number') return parsed;
    }
  } catch {
    /* fall through to seed */
  }
  return { jobs: seedJobs(), seq: 421 };
}

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode: keep in memory */
  }
  channel?.postMessage('sync');
  listeners.forEach((l) => l());
}

function reloadFromStorage() {
  state = load();
  listeners.forEach((l) => l());
}

if (channel) channel.onmessage = reloadFromStorage;
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) reloadFromStorage();
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useJobs() {
  return useSyncExternalStore(subscribe, () => state.jobs);
}

export function useJob(id: string | undefined) {
  const jobs = useJobs();
  return id ? jobs.find((j) => j.id.toUpperCase() === id.toUpperCase()) : undefined;
}

export function getJob(id: string) {
  return state.jobs.find((j) => j.id.toUpperCase() === id.toUpperCase());
}

function patch(id: string, fn: (j: Job) => Job) {
  commit({ ...state, jobs: state.jobs.map((j) => (j.id === id ? fn(j) : j)) });
}

function newId(seq: number) {
  const d = new Date();
  return `QMC-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}-${String(seq).padStart(4, '0')}`;
}

/** The ID the next booking will get (for the live WhatsApp preview). */
export function peekNextId() {
  return newId(state.seq);
}

export const jobsApi = {
  create(input: NewJobInput): Job {
    const now = new Date();
    const base: Job = {
      ...input,
      id: newId(state.seq),
      createdAt: now.toISOString(),
      stage: 'booked',
      history: [],
      messages: [],
    };
    const job = applyStage(base, 'booked', now);
    commit({ jobs: [job, ...state.jobs], seq: state.seq + 1 });
    return job;
  },

  /** Staff action: move to the next stage. Returns false when the customer still has to approve. */
  advance(id: string, at = new Date()): boolean {
    const job = getJob(id);
    if (!job) return false;
    if (awaitingApproval(job)) return false;
    const to = nextStage(job);
    if (!to) return false;
    patch(job.id, (j) => applyStage(j, to, at));
    return true;
  },

  approve(id: string, at = new Date()) {
    const job = getJob(id);
    if (!job || !awaitingApproval(job)) return;
    patch(job.id, (j) => applyApproval(j, at));
  },

  /** Put one job back to "booked" with a fresh thread (used by demo autoplay). */
  restart(id: string, at = new Date()) {
    const job = getJob(id);
    if (!job) return;
    const fresh: Job = {
      ...job,
      stage: 'booked',
      history: [],
      messages: [],
      estimate: undefined,
      eta: undefined,
      createdAt: at.toISOString(),
      pickup: { ...job.pickup, date: ymd(at) },
    };
    patch(job.id, () => applyStage(fresh, 'booked', at));
  },

  reset() {
    commit({ jobs: seedJobs(), seq: 421 });
  },
};

// ---------------------------------------------------------------------------
// Seed jobs: fictional customers, current Indian-market cars, Goan areas
// ---------------------------------------------------------------------------
interface Seed {
  id: string;
  name: string;
  phone: string;
  make: string;
  model: string;
  fuel: Fuel;
  reg: string;
  services: ServiceId[];
  symptoms?: string[];
  insurer?: string;
  area: string;
  stage: Stage;
  /** minutes ago the booking was made */
  startedAgo: number;
  /** minutes since the last update (default 6) */
  idleAgo?: number;
  slot: string;
  pickupTomorrow?: boolean;
}

export const DEMO_JOB_ID = 'QMC-2612-0416';

const SEEDS: Seed[] = [
  { id: 'QMC-2612-0404', name: 'Francis Colaco', phone: '98224 10356', make: 'Toyota', model: 'Innova Crysta', fuel: 'Diesel', reg: 'GA 08 D 6014', services: ['bodyshop'], area: 'Majorda', stage: 'repair', startedAgo: 2900, idleAgo: 95, slot: '11 am – 1 pm' },
  { id: 'QMC-2612-0407', name: 'Neha Bhat', phone: '97659 03381', make: 'Maruti Suzuki', model: 'Brezza', fuel: 'Petrol', reg: 'GA 06 C 2290', services: ['periodic'], area: 'Zuarinagar', stage: 'ready', startedAgo: 1620, idleAgo: 22, slot: '9 – 11 am' },
  { id: 'QMC-2612-0409', name: 'Ashwini Sawant', phone: '90496 72214', make: 'Kia', model: 'Sonet', fuel: 'Diesel', reg: 'GA 08 J 4127', services: ['periodic', 'alignment'], area: 'Cansaulim', stage: 'inspection', startedAgo: 330, idleAgo: 48, slot: '9 – 11 am' },
  { id: 'QMC-2612-0410', name: 'Sanjay Prabhu', phone: '98810 25573', make: 'Mahindra', model: 'XUV700', fuel: 'Diesel', reg: 'GA 07 L 8842', services: ['repairs'], symptoms: ['Strange noise'], area: 'Panaji', stage: 'pickup', startedAgo: 190, idleAgo: 64, slot: '11 am – 1 pm' },
  { id: 'QMC-2612-0411', name: "Anthony D'Souza", phone: '98220 41187', make: 'Toyota', model: 'Innova Crysta', fuel: 'Diesel', reg: 'GA 08 F 2217', services: ['periodic'], area: 'Margao', stage: 'delivered', startedAgo: 1580, idleAgo: 140, slot: '9 – 11 am' },
  { id: 'QMC-2612-0412', name: 'Fatima Shaikh', phone: '97654 22310', make: 'Kia', model: 'Seltos', fuel: 'Petrol', reg: 'GA 06 E 7731', services: ['periodic', 'alignment'], area: 'Vasco da Gama', stage: 'ready', startedAgo: 1500, idleAgo: 9, slot: '11 am – 1 pm' },
  { id: 'QMC-2612-0413', name: 'Maria Fernandes', phone: '98901 55642', make: 'Tata', model: 'Punch', fuel: 'Petrol', reg: 'GA 02 AB 4410', services: ['polishing'], area: 'Colva', stage: 'qc', startedAgo: 420, idleAgo: 31, slot: '9 – 11 am' },
  { id: 'QMC-2612-0414', name: 'Vikram Gaonkar', phone: '94221 70938', make: 'Tata', model: 'Nexon', fuel: 'Diesel', reg: 'GA 07 K 9035', services: ['repairs'], symptoms: ['Clutch feels hard'], area: 'Ponda', stage: 'repair', startedAgo: 1440, idleAgo: 180, slot: '2 – 4 pm' },
  { id: 'QMC-2612-0415', name: 'Joel Pereira', phone: '90110 38846', make: 'Mahindra', model: 'Thar', fuel: 'Diesel', reg: 'GA 03 W 1188', services: ['insurance', 'bodyshop'], symptoms: ['Accident damage'], insurer: 'ICICI Lombard', area: 'Cortalim', stage: 'claim', startedAgo: 1700, idleAgo: 210, slot: '9 – 11 am' },
  { id: DEMO_JOB_ID, name: 'Sneha Kamat', phone: '98504 61129', make: 'Hyundai', model: 'Creta', fuel: 'Petrol', reg: 'GA 08 H 5402', services: ['periodic'], symptoms: ['AC not cooling'], area: 'Verna', stage: 'inspection', startedAgo: 260, slot: '9 – 11 am' },
  { id: 'QMC-2612-0417', name: 'Rohan Naik', phone: '98230 17765', make: 'Maruti Suzuki', model: 'Baleno', fuel: 'Petrol', reg: 'GA 08 M 3329', services: ['periodic', 'tyres'], area: 'Nuvem', stage: 'repair', startedAgo: 400, idleAgo: 40, slot: '9 – 11 am' },
  { id: 'QMC-2612-0418', name: 'Pooja Desai', phone: '97300 84412', make: 'Maruti Suzuki', model: 'Brezza', fuel: 'CNG', reg: 'GA 02 N 6650', services: ['bodyshop'], area: 'Navelim', stage: 'booked', startedAgo: 35, slot: '9 – 11 am', pickupTomorrow: true },
  { id: 'QMC-2612-0419', name: 'Clinton Rodrigues', phone: '99234 58107', make: 'Maruti Suzuki', model: 'Grand Vitara', fuel: 'Petrol', reg: 'GA 08 P 1563', services: ['periodic'], area: 'Benaulim', stage: 'booked', startedAgo: 14, slot: '2 – 4 pm', pickupTomorrow: true },
];

/** Seeds read like a working day: outside 10 am – 5:45 pm they are anchored to 5:45 pm. */
function seedAnchor() {
  const d = new Date();
  const mins = d.getHours() * 60 + d.getMinutes();
  if (mins > 17 * 60 + 45) d.setHours(17, 45, 0, 0);
  else if (mins < 10 * 60) {
    d.setDate(d.getDate() - 1);
    d.setHours(17, 45, 0, 0);
  }
  return d.getTime();
}

function seedJobs(): Job[] {
  const now = seedAnchor();
  return SEEDS.map((s) => {
    const start = new Date(now - s.startedAgo * 60e3);
    const pickupDate = new Date(start);
    if (s.pickupTomorrow) pickupDate.setDate(pickupDate.getDate() + 1);
    let job: Job = {
      id: s.id,
      createdAt: start.toISOString(),
      customer: { name: s.name, phone: s.phone, whatsappOptIn: true },
      car: { make: s.make, model: s.model, fuel: s.fuel, reg: s.reg },
      services: s.services,
      symptoms: s.symptoms ?? [],
      pickup: { date: ymd(pickupDate), slot: s.slot, area: s.area, address: `${s.area}, Goa`, dropSame: true },
      insurance: s.insurer ? { insurer: s.insurer } : undefined,
      stage: 'booked',
      history: [],
      messages: [],
      seeded: true,
    };
    // Walk the job through its stages, spacing events evenly between booking and a few minutes ago.
    const path = stagesFor(job).map((x) => x.id);
    const target = path.indexOf(s.stage);
    const span = Math.max(s.startedAgo - (s.idleAgo ?? 6), 1) * 60e3;
    const at = (i: number) => new Date(start.getTime() + (span * i) / Math.max(target, 1));
    job = applyStage(job, 'booked', at(0));
    for (let i = 1; i <= target; i++) {
      // Leaving inspection needs the customer's approval, which also opens the next stage.
      job = path[i - 1] === 'inspection' ? applyApproval(job, at(i)) : applyStage(job, path[i], at(i));
    }
    return job;
  });
}

state = load();
