import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '../lib/cn';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: false });
}

/** A generic modern phone frame. Screen content fills below the status bar. */
export function Phone({ children, width = 320, className }: { children: ReactNode; width?: number; className?: string }) {
  const clock = useClock();
  return (
    <div
      className={cn(
        'relative shrink-0 rounded-[3rem] bg-[#121110] p-[9px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.09),inset_0_0_0_1px_rgba(255,255,255,0.06)]',
        className,
      )}
      style={{ width }}
    >
      <div className="relative overflow-hidden rounded-[2.45rem] bg-white" style={{ aspectRatio: '9 / 19.3' }}>
        <div className="absolute inset-x-0 top-0 z-30 flex h-[42px] items-center justify-between bg-white px-7 text-[13.5px] font-semibold text-black">
          <span className="tabular-nums">{clock}</span>
          <span className="absolute left-1/2 top-[9px] h-[25px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-[5px]" aria-hidden="true">
            <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#000" /><rect x="4.5" y="5" width="3" height="6" rx="1" fill="#000" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#000" /><rect x="13.5" y="0" width="3" height="11" rx="1" fill="#000" /></svg>
            <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.1-1.1A9.3 9.3 0 0 0 7.5.6 9.3 9.3 0 0 0 .9 3.2L2 4.3a7.7 7.7 0 0 1 5.5-2.1Zm0 3.1c1.3 0 2.4.5 3.3 1.2l1.1-1.1a6.3 6.3 0 0 0-8.8 0l1.1 1.1c.9-.7 2-1.2 3.3-1.2Zm0 3.1c.5 0 .9.2 1.2.5L7.5 10 6.3 8.9c.3-.3.7-.5 1.2-.5Z" fill="#000" /></svg>
            <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.2" fill="none" stroke="#000" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="2" fill="#000" /><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="#000" opacity=".45" /></svg>
          </span>
        </div>
        <div className="absolute inset-0 top-[42px]">{children}</div>
        <div className="pointer-events-none absolute bottom-[7px] left-1/2 z-30 h-[5px] w-[118px] -translate-x-1/2 rounded-full bg-black/85" />
      </div>
    </div>
  );
}
