import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import { Link } from 'react-router-dom';
import { Monogram } from '../components/Brand';
import { StageTrack } from '../components/StageTrack';
import { CarPhoto, LiveDot, WhatsAppIcon } from '../components/common';
import { WaChat } from '../components/WaChat';
import { cn } from '../lib/cn';
import { isSameDay, longDay, shortName, timeLabel } from '../lib/format';
import { STAGES, awaitingApproval, nextStage, stageDef } from '../lib/stages';
import { jobsApi, useJobs } from '../lib/store';
import type { Job, ServiceId } from '../lib/types';

const SHORT: Record<ServiceId, string> = {
  periodic: 'Service',
  repairs: 'Repairs',
  bodyshop: 'Body shop',
  insurance: 'Insurance',
  alignment: 'Alignment',
  polishing: 'Polish',
  tyres: 'Tyres & battery',
  pickup: 'Pick & drop',
};

function useNow(ms: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

function since(ms: number) {
  const m = Math.max(0, Math.round(ms / 60000));
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ${m % 60}m`;
  return `${Math.floor(h / 24)}d`;
}

const lastEventAt = (j: Job) => new Date(j.history[j.history.length - 1]?.at ?? j.createdAt).getTime();
const makeShort = (make: string) => (make === 'Maruti Suzuki' ? 'Maruti' : make);

export function Workshop() {
  const jobs = useJobs();
  const now = useNow(30000);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const seen = useRef<Map<string, number> | null>(null);

  useEffect(() => {
    document.title = 'Workshop board · QMC (concept)';
  }, []);

  // A toast (sonner) for every new WhatsApp, whoever triggered it (this tab or another).
  useEffect(() => {
    const prev = seen.current;
    seen.current = new Map(jobs.map((j) => [j.id, j.messages.length]));
    if (!prev) return;
    for (const j of jobs) {
      const before = prev.get(j.id) ?? 0;
      for (const m of j.messages.slice(before)) {
        const sent = m.from === 'qmc';
        toast(sent ? 'WhatsApp sent' : `${shortName(j.customer.name)} replied`, {
          id: m.id,
          duration: 5200,
          icon: <WhatsAppIcon size={16} className={sent ? 'text-wa' : 'text-amber'} />,
          description: sent ? `${shortName(j.customer.name)} · ${m.template} · ${m.text.split('\n')[0]}` : `${makeShort(j.car.make)} ${j.car.model} · ${m.text}`,
        });
      }
    }
  }, [jobs]);

  const columns = useMemo(
    () => STAGES.map((def) => ({ def, jobs: jobs.filter((j) => j.stage === def.id).sort((a, b) => lastEventAt(b) - lastEventAt(a)) })),
    [jobs],
  );
  const inWorkshop = jobs.filter((j) => !['booked', 'delivered'].includes(j.stage)).length;
  const sentToday = jobs.reduce((n, j) => n + j.messages.filter((m) => m.from === 'qmc' && isSameDay(new Date(m.at), new Date(now))).length, 0);
  const selected = jobs.find((j) => j.id === selectedId);

  return (
    <div className="min-h-svh bg-ink text-white">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-ink/90 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-3 px-4 sm:gap-4 md:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="QMC customer site">
            <Monogram size={30} />
            <span className="display text-[25px]">
              QMC<span className="text-signal">.</span>
            </span>
          </Link>
          <span className="hidden h-7 w-px bg-white/10 sm:block" />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[15px] font-semibold">Workshop board</div>
            <div className="mono hidden text-[11px] text-white/45 sm:block">Verna · {longDay(new Date(now))}</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="mr-3 hidden items-center gap-2 text-[13px] text-white/70 lg:flex">
              <LiveDot /> <b className="font-semibold text-white">{inWorkshop}</b> cars in the workshop
            </span>
            <span className="mr-4 hidden items-center gap-2 border-l border-white/10 pl-5 text-[13px] text-white/70 lg:flex">
              <b className="font-semibold text-white">{sentToday}</b> WhatsApps sent today
            </span>
            <Link to="/" className="btn btn-line btn-sm px-3 sm:px-4">
              <span className="sm:hidden">Site</span>
              <span className="hidden sm:inline">Customer site</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="no-scrollbar snap-x snap-mandatory scroll-px-4 overflow-x-auto md:snap-none">
        <LayoutGroup>
          <div className="grid w-max auto-cols-[82vw] grid-flow-col gap-3 p-4 md:w-auto md:min-w-[1680px] md:auto-cols-[minmax(196px,1fr)] md:p-5 2xl:min-w-0">
            {columns.map(({ def, jobs: list }) => (
              <section key={def.id} className="flex min-h-[calc(100svh-104px)] snap-start flex-col rounded-xl border border-white/[0.06] bg-ink-2/70">
                <header className="px-3.5 pb-3 pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold">{def.short}</span>
                    <span className="mono text-[12px] text-white/50">{list.length}</span>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-white/35">
                    {def.insuranceOnly ? 'Insurance jobs · ' : ''}
                    {def.template}
                  </div>
                </header>
                <div className="flex flex-1 flex-col gap-2.5 px-2.5 pb-3">
                  <AnimatePresence mode="popLayout">
                    {list.map((j) => (
                      <JobCard
                        key={j.id}
                        job={j}
                        now={now}
                        onOpen={() => setSelectedId(j.id)}
                      />
                    ))}
                  </AnimatePresence>
                  {list.length === 0 && <div className="grid flex-1 place-items-center rounded-lg border border-dashed border-white/[0.07] py-10 text-[12px] text-white/25">No cars</div>}
                </div>
              </section>
            ))}
          </div>
        </LayoutGroup>
      </main>

      {/* job drawer (shadcn Sheet) */}
      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent side="right" className="dark w-full gap-0 border-white/10 bg-ink-2 p-0 text-white sm:max-w-[460px]">
          {selected && (
            <>
              <SheetHeader className="flex-row items-start gap-4 border-b border-white/10 p-5 pr-12">
                <CarPhoto make={selected.car.make} model={selected.car.model} className="h-16 w-24 shrink-0" rounded="rounded-md" />
                <div className="min-w-0 flex-1">
                  <div className="mono text-[11.5px] text-white/45">
                    {selected.id}
                    {selected.car.reg && ` · ${selected.car.reg}`}
                  </div>
                  <SheetTitle className="text-[18px] font-semibold text-white">
                    {selected.car.make} {selected.car.model}
                  </SheetTitle>
                  <SheetDescription className="text-[13px] text-white/55">
                    {selected.customer.name} · {selected.customer.phone}
                  </SheetDescription>
                </div>
              </SheetHeader>
              <div className="flex-1 space-y-6 overflow-y-auto p-5">
                <StageTrack job={selected} />
                <div>
                  <h3 className="display mb-3 text-[22px]">WhatsApp thread</h3>
                  <div className="h-[min(520px,60svh)] overflow-hidden rounded-lg border border-white/10">
                    <WaChat messages={selected.messages} />
                  </div>
                </div>
                <Link to={`/track/${selected.id}`} className="btn btn-line btn-sm">
                  Customer view
                </Link>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <Toaster
        position="bottom-right"
        visibleToasts={4}
        style={{ '--normal-bg': '#181818', '--normal-text': '#fff', '--normal-border': 'rgb(255 255 255 / 0.1)', '--border-radius': '10px' } as React.CSSProperties}
      />
    </div>
  );
}

function JobCard({ job, now, onOpen }: { job: Job; now: number; onOpen: () => void }) {
  const to = nextStage(job);
  const waiting = awaitingApproval(job);
  const lastSent = [...job.messages].reverse().find((m) => m.from === 'qmc');
  const action = to ? stageDef(to).staffAction : null;

  return (
    <motion.article
      layout
      layoutId={job.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 360, damping: 34 }}
      className="rounded-lg border border-white/[0.07] bg-ink-3 p-2.5 transition-colors 2xl:p-3"
    >
      <button type="button" onClick={onOpen} className="block w-full text-left">
        <div className="relative">
          <CarPhoto make={job.car.make} model={job.car.model} className="h-[150px] w-full md:h-[92px] 2xl:h-[128px]" rounded="rounded-md" sizes="(min-width: 768px) 240px, 82vw" />
          {job.car.reg && (
            <span className="mono absolute bottom-1.5 left-1.5 z-[2] rounded-sm bg-ink/80 px-1.5 py-0.5 text-[10px] tracking-[0.06em] text-white backdrop-blur">{job.car.reg}</span>
          )}
        </div>
        <div className="mt-2.5 px-1">
          <div className="truncate text-[14px] font-semibold 2xl:text-[15.5px]">
            {makeShort(job.car.make)} {job.car.model}
          </div>
          <div className="mt-0.5 truncate text-[12px] text-white/50 2xl:text-[13px]">
            {shortName(job.customer.name)} · {job.pickup.area}
          </div>
          <div className={cn('mt-1.5 truncate text-[12px] 2xl:text-[13px]', job.insurance ? 'text-amber' : 'text-white/70')}>
            {(job.services.length ? job.services.map((s) => SHORT[s]) : ['Check-up']).slice(0, 2).join(' · ')}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-white/40">
            <span>{since(now - lastEventAt(job))}</span>
            {lastSent && <span className="text-wa/90">Sent {timeLabel(lastSent.at)}</span>}
          </div>
        </div>
      </button>

      {waiting ? (
        <div className="mt-2.5">
          <div className="rounded-md bg-amber/10 px-2.5 py-2 text-[11.5px] font-medium text-amber">Waiting for approval</div>
        </div>
      ) : action ? (
        <button
          type="button"
          onClick={() => jobsApi.advance(job.id)}
          className="btn btn-amber mt-2.5 h-11 w-full gap-1.5 px-2 text-[13.5px] md:h-9 md:text-[12.5px] 2xl:h-10 2xl:text-[13.5px]"
        >
          {action} <WhatsAppIcon size={13} />
        </button>
      ) : (
        <div className="mt-2.5 rounded-md bg-white/[0.04] px-2.5 py-2 text-center text-[11.5px] text-white/40">Closed · review link sent</div>
      )}
    </motion.article>
  );
}
