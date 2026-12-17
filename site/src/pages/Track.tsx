import { Phone as PhoneIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EstimateCard } from '../components/EstimateCard';
import { StageBar, StageTrack, whenLabel } from '../components/StageTrack';
import { CarPhoto, FadedImage, LiveDot, WhatsAppIcon } from '../components/common';
import { serviceTitle } from '../data/content';
import { dayLabel, longDay } from '../lib/format';
import { SITE, telHref, waHref } from '../lib/site';
import { awaitingApproval, etaLabel } from '../lib/stages';
import { jobsApi, useJob, useJobs } from '../lib/store';
import type { Job } from '../lib/types';

export function statusFor(job: Job): { title: string; line: string } {
  switch (job.stage) {
    case 'booked':
      return { title: 'Pickup booked', line: `${dayLabel(job.pickup.date)} · ${job.pickup.slot} · ${job.pickup.area}` };
    case 'pickup':
      return { title: 'Picked up', line: 'On its way to our Verna workshop.' };
    case 'inspection':
      return awaitingApproval(job)
        ? { title: 'Quote ready', line: 'Inspection done. Nothing starts until you approve.' }
        : { title: 'Inspection', line: 'Our technician is checking the car.' };
    case 'claim':
      return { title: 'Claim registered', line: `With ${job.insurance?.insurer ?? 'your insurer'}. Surveyor visit next.` };
    case 'repair':
      return { title: 'In repair', line: job.eta ? `Expected ready ${etaLabel(job.eta)}` : 'Work under way.' };
    case 'qc':
      return { title: 'Quality check', line: 'Final checks, then a wash.' };
    case 'ready':
      return { title: 'Ready', line: 'Out for drop. The final bill is on WhatsApp.' };
    case 'delivered':
      return { title: 'Delivered', line: 'Back at your door. Thank you for choosing QMC.' };
  }
}

// ---------------------------------------------------------------------------
// /track: lookup
// ---------------------------------------------------------------------------
export function TrackLookup() {
  const jobs = useJobs();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [matches, setMatches] = useState<Job[] | null>(null);
  const mine = jobs.filter((j) => !j.seeded);

  useEffect(() => {
    document.title = 'Track my car · QMC Any Car Service';
  }, []);

  const search = () => {
    const raw = q.trim();
    setMatches(null);
    setError('');
    if (!raw) return setError('Enter your Job ID or WhatsApp number.');
    const id = raw.toUpperCase().replace(/\s+/g, '');
    const byId = jobs.find((j) => j.id === id || j.id.replace(/-/g, '') === id.replace(/-/g, ''));
    if (byId) return navigate(`/track/${byId.id}`);
    const digits = raw.replace(/\D/g, '').slice(-10);
    if (digits.length === 10) {
      const found = jobs.filter((j) => j.customer.phone.replace(/\D/g, '').slice(-10) === digits);
      if (found.length === 1) return navigate(`/track/${found[0].id}`);
      if (found.length > 1) return setMatches(found);
    }
    setError('We couldn’t find that job. Check the Job ID in your booking WhatsApp, or call the workshop.');
  };

  return (
    <section className="dark grain relative min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-72px)] overflow-hidden bg-ink">
      <FadedImage src="/images/hero-xuv.jpg" position="50% 40%" opacity={0.3} mask="linear-gradient(to bottom, black 0%, transparent 75%)" className="h-[720px]" />
      <div className="relative mx-auto max-w-[860px] px-5 pb-28 pt-16 text-center md:px-8 md:pt-24">
        <h1 className="display text-[clamp(60px,9vw,136px)] text-white">
          Is my car
          <br />
          <span className="text-amber">ready</span> yet?
        </h1>
        <p className="lede mx-auto mt-6 max-w-[520px] text-white/65">
          Enter the Job ID from your booking WhatsApp, or the WhatsApp number you booked with.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
          className="mx-auto mt-10 flex max-w-[620px] flex-col gap-2 rounded-xl border border-white/12 bg-ink-2 p-2 sm:flex-row"
        >
          <label htmlFor="q" className="sr-only">
            Job ID or WhatsApp number
          </label>
          <div className="relative flex-1">
            <input
              id="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="QMC-2612-0416 or 98xxx xxxxx"
              className="mono h-14 w-full rounded-lg bg-transparent px-4 text-[16px] uppercase tracking-[0.04em] text-white outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-white/30"
              autoComplete="off"
            />
          </div>
          <button type="submit" className="btn btn-amber btn-lg">
            Track
          </button>
        </form>
        {error && (
          <p role="alert" className="mx-auto mt-4 max-w-[560px] text-[14.5px] text-signal-bright">
            {error}{' '}
            <a href={telHref} className="font-semibold text-white underline underline-offset-2">
              {SITE.phoneDisplay}
            </a>
          </p>
        )}

        {matches && (
          <div className="mx-auto mt-8 max-w-[620px] space-y-2 text-left">
            {matches.map((j) => (
              <JobRow key={j.id} job={j} />
            ))}
          </div>
        )}

        {mine.length > 0 && (
          <div className="mx-auto mt-14 max-w-[620px] text-left">
            <div className="text-[14px] font-semibold text-white/60">Booked on this device</div>
            <div className="mt-3 space-y-2">
              {mine.slice(0, 4).map((j) => (
                <JobRow key={j.id} job={j} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function JobRow({ job }: { job: Job }) {
  const st = statusFor(job);
  return (
    <Link to={`/track/${job.id}`} className="card-dark flex items-center gap-4 p-3 pr-5 transition hover:border-white/25">
      <CarPhoto make={job.car.make} model={job.car.model} className="h-14 w-20 shrink-0" rounded="rounded-md" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold text-white">
          {job.car.make} {job.car.model}
        </div>
        <div className="mono text-[11.5px] text-white/45">{job.id}</div>
      </div>
      <span className="shrink-0 text-[14px] font-semibold text-amber">{st.title}</span>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// /track/:jobId
// ---------------------------------------------------------------------------
export function TrackJob() {
  const { jobId } = useParams();
  const job = useJob(jobId);

  useEffect(() => {
    document.title = job ? `${job.id} · Track my car · QMC` : 'Job not found · QMC';
  }, [job]);

  const lastAt = useMemo(() => (job ? job.history[job.history.length - 1]?.at : undefined), [job]);

  if (!job) {
    return (
      <section className="bg-ink px-5 py-32 text-center">
        <h1 className="display text-[64px] text-white">Job not found</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">
          We couldn’t find <span className="mono text-white">{jobId}</span>. Check the Job ID in your booking WhatsApp.
        </p>
        <Link to="/track" className="btn btn-amber mt-8">
          Try again
        </Link>
      </section>
    );
  }

  const st = statusFor(job);

  return (
    <section className="relative bg-ink pb-28">
      {/* status hero */}
      <div className="grain relative overflow-hidden border-b border-white/[0.07]">
        <div className="relative mx-auto grid grid-cols-1 max-w-[1320px] items-center gap-8 px-5 py-10 md:px-8 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-14 lg:py-14">
          <div className="relative">
            <CarPhoto make={job.car.make} model={job.car.model} className="aspect-[16/10] w-full" rounded="rounded-xl" sizes="(min-width: 1024px) 400px, 100vw" />
            {job.car.reg && (
              <span className="mono absolute bottom-3 left-3 z-[2] rounded-sm border border-white/15 bg-ink/80 px-2.5 py-1 text-[12px] tracking-[0.08em] text-white backdrop-blur">
                {job.car.reg}
              </span>
            )}
          </div>
          <div>
            <motion.h1 key={st.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="display text-[clamp(60px,8.6vw,128px)] text-white">
              {st.title}
            </motion.h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-white/55">
              <LiveDot />
              <span className="mono text-white/80">{job.id}</span>
              <span aria-hidden="true">·</span>
              <span>
                {job.car.make} {job.car.model}
              </span>
            </div>
            <motion.p key={st.line} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mt-5 text-[19px] text-white/75">
              {job.stage === 'repair' && job.eta ? (
                <span className="font-semibold text-amber">{st.line}</span>
              ) : (
                st.line
              )}
            </motion.p>
            <StageBar job={job} className="mt-8 max-w-[640px]" />
            {lastAt && (
              <div className="mt-3 flex items-center gap-2 text-[13px] text-white/45">
                <WhatsAppIcon size={12} className="text-wa" /> Last update {whenLabel(lastAt)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* details */}
      <div className="mx-auto grid grid-cols-1 max-w-[1320px] gap-6 px-5 pt-10 md:px-8 lg:grid-cols-2 lg:pt-14">
        <div className="card-dark p-6 md:p-7">
          <h2 className="display text-[28px] text-white">Progress</h2>
          <StageTrack job={job} className="mt-6" />
        </div>

        <div className="space-y-6">
          <div id="estimate">
            <EstimateCard job={job} onApprove={() => jobsApi.approve(job.id)} />
          </div>
          <div className="card-dark p-6 md:p-7">
            <h2 className="display text-[28px] text-white">Pick-up & drop</h2>
            <div className="mt-4 space-y-3 text-[15px] text-white/80">
              <div>
                {longDay(job.pickup.date)} · {job.pickup.slot}
                <span className="block text-white/50">{job.pickup.address}</span>
              </div>
              <div className="text-white/50">Drop: {job.pickup.dropSame ? 'same address' : job.pickup.dropAddress}</div>
              <div className="text-white/50">Needs: {[...job.services.map(serviceTitle), ...job.symptoms].join(', ') || 'General check-up'}</div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={telHref} className="btn btn-line btn-sm">
                <PhoneIcon size={15} /> Call the workshop
              </a>
              <a href={waHref(`Hi QMC, about my job ${job.id}`)} target="_blank" rel="noreferrer" className="btn btn-line btn-sm">
                <WhatsAppIcon size={15} className="text-wa" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
