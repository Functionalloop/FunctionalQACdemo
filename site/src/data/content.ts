import {
  BadgeCheck,
  BatteryCharging,
  CalendarCheck2,
  Car,
  Cog,
  Crosshair,
  Factory,
  HandCoins,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Timer,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '../lib/types';

// All copy below comes from QMC's own sites and Google listing (Reference/content/qmc-content.md).
// Tightened for the web; no new facts, prices, warranties or counts.

export interface Service {
  id: ServiceId;
  title: string;
  blurb: string;
  covers: string[];
  icon: LucideIcon;
  image?: string;
}

export const SERVICES: Service[] = [
  {
    id: 'periodic',
    title: 'Periodic service',
    blurb: 'Paid services for all cars: oil and filters, tune-up, top-ups and a full vehicle inspection.',
    covers: ['Oil change', 'Air & cabin filter', 'Tune-up', 'Vehicle inspection', 'Wiper blades'],
    icon: CalendarCheck2,
    image: '/images/service-periodic.jpg',
  },
  {
    id: 'repairs',
    title: 'Engine, gearbox & suspension',
    blurb: 'Repairs including suspension, gearbox and engine, plus diagnostics when a warning light comes on.',
    covers: ['Clutch & gearbox', 'Suspension & steering', 'Engine repair', 'Diagnostics', 'Exhaust'],
    icon: Cog,
  },
  {
    id: 'bodyshop',
    title: 'Denting & painting',
    blurb: 'All types of denting and painting, with the latest denting equipment and a full-fledged paint booth.',
    covers: ['Dent repair', 'Panel & full paint', 'Rust repair', 'Bumpers & trim'],
    icon: SprayCan,
    image: '/images/service-bodyshop.jpg',
  },
  {
    id: 'insurance',
    title: 'Insurance claims',
    blurb: 'Cashless claims with almost all insurance companies in Goa. We register the claim and do the complete paperwork.',
    covers: ['Claim registration', 'Surveyor visit', 'Cashless repair', 'Paperwork'],
    icon: ShieldCheck,
  },
  {
    id: 'alignment',
    title: 'Wheel alignment',
    blurb: 'Wheel alignment and tyre rotation, so the car tracks straight and the tyres wear evenly.',
    covers: ['Alignment', 'Tyre rotation', 'Pressure check'],
    icon: Crosshair,
  },
  {
    id: 'polishing',
    title: 'Polishing',
    blurb: 'Polishing, waxing and detailing, inside and out.',
    covers: ['Polish & wax', 'Detailing', 'Interior vacuum', 'Upholstery'],
    icon: Sparkles,
    image: '/images/service-polishing.jpg',
  },
  {
    id: 'tyres',
    title: 'Tyres & batteries',
    blurb: 'Replacement of tyres and batteries, with battery testing and tyre pressure checks.',
    covers: ['Tyre replacement', 'Battery replacement', 'Battery testing'],
    icon: BatteryCharging,
    image: '/images/service-tyres.jpg',
  },
  {
    id: 'pickup',
    title: 'Pick & drop',
    blurb: 'Free doorstep pick-up and drop. We collect your car, get it fixed and bring it back.',
    covers: ['Pickup your car', 'Get it fixed', 'Drop it back'],
    icon: Truck,
  },
];

export const serviceTitle = (id: ServiceId) => SERVICES.find((s) => s.id === id)?.title ?? id;

/** From QMC's Google categories: work they list that has no card of its own. */
export const ALSO_HANDLED = ['AC & electrical', 'Brakes', 'Glass & windshields', 'Check-engine diagnostics', 'Emergency roadside assistance'];

export const TICKER = [
  'Multi-brand repairs',
  'Genuine parts',
  'Cashless insurance',
  'Free pick & drop',
  'Paint booth',
  'Exceptional T.A.T',
  'WhatsApp updates',
];

export const STEPS = [
  { n: '01', title: 'Book online', body: 'Tell us the car, what it needs and a pickup slot. It takes about two minutes.' },
  { n: '02', title: 'We pick it up', body: 'Free doorstep pickup from home or office. You get a WhatsApp the moment it’s collected.' },
  { n: '03', title: 'Approve, then we fix', body: 'We inspect it and send a fair quote on WhatsApp. Work starts only after you approve.' },
  { n: '04', title: 'Dropped back', body: 'Every stage arrives on WhatsApp, and your car comes back to your door.' },
];

export const WHY: { title: string; body: string; icon: LucideIcon }[] = [
  { title: 'Efficient multi-brand repairs', body: 'Servicing, running repairs and body-shop jobs for all passenger cars, whatever the badge.', icon: Car },
  { title: 'Exceptional T.A.T', body: 'Quick turnaround, with an expected-ready time on WhatsApp so you can plan your day.', icon: Timer },
  { title: 'Genuine parts', body: 'Tie-ups with company dealerships and vendors for genuine parts on every repair.', icon: BadgeCheck },
  { title: 'Cashless insurance', body: 'Cashless tie-ups with almost all insurers in Goa, and preferred by leading insurers.', icon: ShieldCheck },
  { title: 'State-of-the-art facilities', body: 'The latest denting equipment and a full-fledged paint booth for a superior finish.', icon: Factory },
  { title: 'A fair quote, first', body: 'A fair quote before any work starts, with free doorstep pick-up and drop.', icon: HandCoins },
];

export const FAQS = [
  {
    q: 'How often should I get an oil change?',
    a: "Most vehicles need an oil change every 5,000–10,000 km, depending on the manufacturer's recommendations and driving conditions.",
  },
  {
    q: 'How often should I change my air filter?',
    a: 'A car air filter should typically be replaced every 15,000–30,000 km, or sooner if you drive in dusty conditions.',
  },
  {
    q: 'When should I get a tyre rotation?',
    a: 'Tyre rotation is usually recommended every 8,000–10,000 km to promote even tyre wear and extend tyre life.',
  },
  {
    q: 'When should I replace my car battery?',
    a: 'Most car batteries last between 3–5 years. Regular testing can help identify when a replacement is needed.',
  },
  {
    q: 'What happens if I skip a scheduled service?',
    a: 'Skipping scheduled maintenance can lead to reduced performance, increased repair costs, and potential damage to critical vehicle components.',
  },
  {
    q: 'How can I extend the life of my car between services?',
    a: 'Regularly check fluid levels, maintain proper tyre pressure, drive smoothly, and address warning lights or unusual noises promptly.',
  },
];

/** Public Google reviews, quoted as written; names shortened to first name + initial. */
export const REVIEWS: { name: string; text: string; tag?: string }[] = [
  {
    name: 'Ali R.',
    text: 'Best service by mr peter and other staff. Very helpful in all the way… they collected my car from home and did all the paper works of insurance. And also the quality of work is superb.',
    tag: 'Pickup + insurance',
  },
  { name: 'Avilson F.', text: 'Got my Swift serviced and had a great experience. Excellent service, friendly staff, and timely delivery. Highly satisfied!', tag: 'Maruti Swift' },
  { name: 'Conan J.', text: "Exception service! I'm very delighted. Suraj and his team were very helpful and knowledgeable. Will definitely be back." },
  { name: 'Sudesh P.', text: 'Excellent service provider, value for money, quick service. Multi brand workshop especially body shop. Keep up the good work', tag: 'Body shop' },
  { name: 'Suresh B.', text: 'I came with my Kia Seltos vehicle in QMC for general service. The service was quick and also at reasonable price.', tag: 'Kia Seltos' },
  { name: 'Christabelle A.', text: 'Peter Quadros is a very nice person, guides u well n gives u the best service' },
  { name: 'Romelo R.', text: 'I visited QMC Verna for my Datsun general servicing. The service was fast and professional. Thank you, QMC team!' },
  { name: 'Vasim S.', text: 'Very helpful and supportive, and clean work. Detailed work.' },
];

export const SYMPTOMS = ['Strange noise', 'Warning light on', 'AC not cooling', 'Pulling to one side', 'Accident damage', 'Clutch feels hard', "Won't start"];

export const INSURERS = [
  'New India Assurance',
  'United India Insurance',
  'The Oriental Insurance',
  'National Insurance',
  'ICICI Lombard',
  'HDFC ERGO',
  'Tata AIG',
  'SBI General',
  'IFFCO Tokio',
  'Go Digit',
  'Acko',
  'Cholamandalam MS',
  'Royal Sundaram',
  'Other',
  "Don't know yet",
];

/** Suggestions only; QMC confirms pickup on the call. */
export const AREAS = [
  'Verna', 'Margao', 'Vasco da Gama', 'Panaji', 'Ponda', 'Cortalim', 'Colva', 'Benaulim', 'Navelim', 'Nuvem',
  'Majorda', 'Utorda', 'Dabolim', 'Cansaulim', 'Chicalim', 'Loutolim', 'Curtorim', 'Fatorda', 'Raia', 'Sancoale',
];

export const SLOTS = ['9 – 11 am', '11 am – 1 pm', '2 – 4 pm', '4 – 6 pm'];
