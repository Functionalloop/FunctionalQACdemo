import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/cn';
import { rupees, timeLabel } from '../lib/format';
import { telHref } from '../lib/site';
import { covered, payable } from '../lib/stages';
import type { EstimateItem, Job } from '../lib/types';

const STATUS: Record<EstimateItem['status'], { label: string; cls: string }> = {
  needed: { label: 'Needed', cls: 'text-signal' },
  soon: { label: 'Due soon', cls: 'text-[#9a6b00]' },
  ok: { label: 'OK', cls: 'text-ink/45' },
};

/** The quote the customer approves (paper card). Figures are samples for the concept. */
export function EstimateCard({
  job,
  onApprove,
  className,
}: {
  job: Job;
  onApprove?: () => void;
  className?: string;
}) {
  const est = job.estimate;
  if (!est) {
    return (
      <div className={cn('card-paper p-6 text-ink', className)}>
        <h2 className="display text-[28px]">Estimate</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/65">
          Your quote arrives on WhatsApp after the inspection. Nothing starts until you approve it.
        </p>
        <ol className="mt-5 border-t border-ink/10 text-[14.5px] text-ink/70">
          {['Inspection at our Verna workshop', 'Itemised quote on WhatsApp', 'You approve, then work starts'].map((t, i) => (
            <li key={t} className="flex items-baseline gap-3 border-b border-ink/10 py-2.5">
              <span className="display text-[16px] text-ink">0{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  const pay = payable(est.items);
  const cov = covered(est.items);

  return (
    <motion.div layout className={cn('card-paper p-6 text-ink', className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="display text-[28px]">Estimate</h2>
        <span className="text-[12.5px] text-ink/50">Sample figures</span>
      </div>

      <ul className="mt-4 divide-y divide-ink/[0.07]">
        {est.items.map((i) => (
          <li key={i.label} className="flex items-center gap-3 py-2.5">
            <span className={cn('w-[64px] shrink-0 text-[12.5px] font-semibold', STATUS[i.status].cls)}>
              {STATUS[i.status].label}
            </span>
            <span className="min-w-0 flex-1 text-[14.5px] leading-snug">
              {i.label}
              {i.covered && <span className="ml-2 whitespace-nowrap text-[12px] font-semibold text-wa-deep">Cashless</span>}
            </span>
            <span className={cn('mono text-[14px] tabular-nums', i.covered && 'text-ink/40 line-through decoration-ink/30')}>
              {i.amount === 0 ? 'Free' : rupees(i.amount)}
            </span>
          </li>
        ))}
      </ul>

      {cov > 0 && (
        <div className="mt-1 flex justify-between text-[13.5px] text-ink/60">
          <span>Paid by {job.insurance?.insurer ?? 'your insurer'}</span>
          <span className="mono">− {rupees(cov)}</span>
        </div>
      )}

      <div className="mt-3 flex items-end justify-between border-t border-ink/15 pt-4">
        <span className="text-[15px] font-semibold">{cov > 0 ? 'Your share' : 'Estimate'}</span>
        <span className="display text-[44px] leading-none tracking-[-0.01em]">{rupees(pay)}</span>
      </div>

      {est.approved ? (
        <div className="mt-5 rounded-md bg-wa/12 px-3.5 py-3 text-[14px] font-semibold text-wa-deep">
          Approved{est.approvedAt ? ` at ${timeLabel(est.approvedAt)}` : ''} on WhatsApp
        </div>
      ) : (
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onApprove} className="btn btn-amber flex-1">
            Approve estimate
          </button>
          <a href={telHref} className="btn btn-line-ink">
            <Phone size={16} /> Call me
          </a>
        </div>
      )}
    </motion.div>
  );
}
