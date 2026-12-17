import { motion } from 'motion/react';
import { cn } from '../lib/cn';
import { dayLabel, timeLabel } from '../lib/format';
import { awaitingApproval, stageIndex, stagesFor } from '../lib/stages';
import type { Job, Stage } from '../lib/types';
import { LiveDot } from './common';

export function stageTime(job: Job, stage: Stage) {
  for (let i = job.history.length - 1; i >= 0; i--) if (job.history[i].stage === stage) return job.history[i].at;
  return undefined;
}

export function whenLabel(iso: string) {
  const d = dayLabel(iso);
  return d === 'Today' ? timeLabel(iso) : `${d} · ${timeLabel(iso)}`;
}

/** Vertical timeline of a job's stages: done, current (live) and still to come. */
export function StageTrack({ job, tone = 'dark', className }: { job: Job; tone?: 'dark' | 'light'; className?: string }) {
  const stages = stagesFor(job);
  const cur = stageIndex(job);
  const finished = job.stage === 'delivered';
  const waiting = awaitingApproval(job);
  const dark = tone === 'dark';

  return (
    <ol className={cn('relative', className)}>
      {stages.map((s, i) => {
        const done = i < cur || (finished && i === cur);
        const current = i === cur && !finished;
        const at = stageTime(job, s.id);
        return (
          <li key={s.id} className="relative flex gap-4 pb-6 last:pb-0">
            {i < stages.length - 1 && (
              <span className={cn('absolute bottom-0 left-[15px] top-9 w-[2px] rounded-full', dark ? 'bg-white/10' : 'bg-ink/10')}>
                <motion.span
                  className="absolute inset-x-0 top-0 rounded-full bg-amber"
                  initial={false}
                  animate={{ height: i < cur ? '100%' : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </span>
            )}
            <span
              className={cn(
                'relative z-[1] grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-colors duration-500',
                done && 'border-amber bg-amber text-ink',
                current && 'border-signal-bright bg-ink text-white',
                !done && !current && (dark ? 'border-white/15 text-white/35' : 'border-ink/15 text-ink/35'),
              )}
            >
              {current ? <LiveDot /> : <span className="mono text-[11px] font-semibold">{i + 1}</span>}
            </span>
            <div className="min-w-0 flex-1 pt-[5px]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span
                  className={cn(
                    'text-[15px] font-semibold',
                    !done && !current && (dark ? 'text-white/40' : 'text-ink/40'),
                    current && (dark ? 'text-white' : 'text-ink'),
                  )}
                >
                  {s.label}
                </span>
                {at && <span className={cn('mono text-[11.5px]', dark ? 'text-white/45' : 'text-ink/50')}>{whenLabel(at)}</span>}
              </div>
              {current && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn('mt-1 text-[13.5px] leading-snug', dark ? 'text-white/60' : 'text-ink/60')}
                >
                  {waiting ? 'Quote sent on WhatsApp. Waiting for your approval.' : s.blurb}
                </motion.p>
              )}
              {at && job.customer.whatsappOptIn && (
                <div className={cn('mt-1 text-[12.5px]', dark ? 'text-wa' : 'text-wa-deep')}>Sent on WhatsApp</div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Thin segmented progress bar. */
export function StageBar({ job, tone = 'dark', className }: { job: Job; tone?: 'dark' | 'light'; className?: string }) {
  const stages = stagesFor(job);
  const cur = stageIndex(job);
  const finished = job.stage === 'delivered';
  return (
    <div className={cn('flex gap-1', className)} aria-hidden="true">
      {stages.map((s, i) => (
        <span key={s.id} className={cn('relative h-1.5 flex-1 overflow-hidden rounded-full', tone === 'dark' ? 'bg-white/10' : 'bg-ink/10')}>
          <motion.span
            className={cn('absolute inset-y-0 left-0 rounded-full', i === cur && !finished ? 'bg-signal-bright' : 'bg-amber')}
            initial={false}
            animate={{ width: i < cur || finished ? '100%' : i === cur ? '55%' : '0%' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </span>
      ))}
    </div>
  );
}
