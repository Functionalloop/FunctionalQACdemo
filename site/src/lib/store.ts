import { useSyncExternalStore } from 'react';
import { ymd } from './format';
import { applyApproval, applyStage, awaitingApproval, nextStage, stagesFor } from './stages';
import type { Fuel, Job, NewJobInput, ServiceId, Stage } from './types';

// Demo data lives in localStorage and syncs across tabs (track page + workshop board side by side).
const KEY = 'qmc-concept-jobs-v2';
const CHANNEL = 'qmc-concept';

interface State {
  jobs: Job[];
  seq: number;
}

const listeners = new Set<() => void>();
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL) : null;
let state: State = load();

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
  advance(id: string): boolean {
    const job = getJob(id);
    if (!job) return false;
    if (awaitingApproval(job)) return false;
    const to = nextStage(job);
    if (!to) return false;
    patch(job.id, (j) => applyStage(j, to, new Date()));
    return true;
  },

  approve(id: string) {
    const job = getJob(id);
    if (!job || !awaitingApproval(job)) return;
    patch(job.id, (j) => applyApproval(j, new Date()));
  },

  /** Put one job back to "booked" with a fresh thread (used by demo autoplay). */
  restart(id: string) {
    const job = getJob(id);
    if (!job) return;
    const now = new Date();
    const fresh: Job = { ...job, stage: 'booked', history: [], messages: [], estimate: undefined, eta: undefined, createdAt: now.toISOString() };
    patch(job.id, () => applyStage(fresh, 'booked', now));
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
  slot: string;
  pickupTomorrow?: boolean;
}

export const DEMO_JOB_ID = 'QMC-2612-0416';

const SEEDS: Seed[] = [
  { id: 'QMC-2612-0411', name: "Anthony D'Souza", phone: '98220 41187', make: 'Toyota', model: 'Innova Crysta', fuel: 'Diesel', reg: 'GA 08 F 2217', services: ['periodic'], area: 'Margao', stage: 'delivered', startedAgo: 1580, slot: '9 – 11 am' },
  { id: 'QMC-2612-0412', name: 'Fatima Shaikh', phone: '97654 22310', make: 'Kia', model: 'Seltos', fuel: 'Petrol', reg: 'GA 06 E 7731', services: ['periodic', 'alignment'], area: 'Vasco da Gama', stage: 'ready', startedAgo: 1500, slot: '11 am – 1 pm' },
  { id: 'QMC-2612-0413', name: 'Maria Fernandes', phone: '98901 55642', make: 'Tata', model: 'Punch', fuel: 'Petrol', reg: 'GA 02 AB 4410', services: ['polishing'], area: 'Colva', stage: 'qc', startedAgo: 420, slot: '9 – 11 am' },
  { id: 'QMC-2612-0414', name: 'Vikram Gaonkar', phone: '94221 70938', make: 'Tata', model: 'Nexon', fuel: 'Diesel', reg: 'GA 07 K 9035', services: ['repairs'], symptoms: ['Clutch feels hard'], area: 'Ponda', stage: 'repair', startedAgo: 1440, slot: '2 – 4 pm' },
  { id: 'QMC-2612-0415', name: 'Joel Pereira', phone: '90110 38846', make: 'Mahindra', model: 'Thar', fuel: 'Diesel', reg: 'GA 03 W 1188', services: ['insurance', 'bodyshop'], symptoms: ['Accident damage'], insurer: 'ICICI Lombard', area: 'Cortalim', stage: 'claim', startedAgo: 1700, slot: '9 – 11 am' },
  { id: DEMO_JOB_ID, name: 'Sneha Kamat', phone: '98504 61129', make: 'Hyundai', model: 'Creta', fuel: 'Petrol', reg: 'GA 08 H 5402', services: ['periodic'], symptoms: ['AC not cooling'], area: 'Verna', stage: 'inspection', startedAgo: 260, slot: '9 – 11 am' },
  { id: 'QMC-2612-0417', name: 'Rohan Naik', phone: '98230 17765', make: 'Maruti Suzuki', model: 'Baleno', fuel: 'Petrol', reg: 'GA 08 M 3329', services: ['periodic', 'tyres'], area: 'Nuvem', stage: 'pickup', startedAgo: 140, slot: '11 am – 1 pm' },
  { id: 'QMC-2612-0418', name: 'Pooja Desai', phone: '97300 84412', make: 'Maruti Suzuki', model: 'Brezza', fuel: 'CNG', reg: 'GA 02 N 6650', services: ['bodyshop'], area: 'Navelim', stage: 'booked', startedAgo: 35, slot: '9 – 11 am', pickupTomorrow: true },
];

function seedJobs(): Job[] {
  const now = Date.now();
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
    const span = Math.max(s.startedAgo - 6, 1) * 60e3;
    const at = (i: number) => new Date(start.getTime() + (span * i) / Math.max(target, 1));
    job = applyStage(job, 'booked', at(0));
    for (let i = 1; i <= target; i++) {
      // Leaving inspection needs the customer's approval, which also opens the next stage.
      job = path[i - 1] === 'inspection' ? applyApproval(job, at(i)) : applyStage(job, path[i], at(i));
    }
    return job;
  });
}
