import { ArrowLeft, Camera, CheckCheck, CornerUpLeft, ExternalLink, Lock, Mic, MoreVertical, Paperclip, Phone as PhoneIcon, Smile, Video } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Fragment, useEffect, useRef } from 'react';
import { cn } from '../lib/cn';
import { timeLabel } from '../lib/format';
import type { WaMessage } from '../lib/types';
import { Monogram } from './Brand';

const URL_BUTTONS = new Set(['Track my car', 'Leave a review', 'View bill']);

function chatDay(iso: string) {
  const d = new Date(iso);
  const t = new Date();
  const y = new Date();
  y.setDate(t.getDate() - 1);
  const same = (a: Date, b: Date) => a.toDateString() === b.toDateString();
  if (same(d, t)) return 'Today';
  if (same(d, y)) return 'Yesterday';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*\n]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 2 && p.startsWith('*') && p.endsWith('*') ? (
          <strong key={i} className="font-semibold">
            {p.slice(1, -1)}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

interface WaChatProps {
  messages: WaMessage[];
  typing?: boolean;
  /** A button label currently being "tapped" (autoplay / demo). */
  pressed?: string | null;
  onButton?: (label: string, message: WaMessage) => void;
  className?: string;
}

/** Customer-side WhatsApp thread with QMC's business account (light theme). */
export function WaChat({ messages, typing, pressed, onButton, className }: WaChatProps) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const id = requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }));
    return () => cancelAnimationFrame(id);
  }, [messages.length, typing]);

  const lastWithButtons = [...messages].reverse().find((m) => m.buttons?.length)?.id;

  return (
    <div className={cn('flex h-full flex-col bg-wa-wall text-[#111b21]', className)}>
      {/* header */}
      <div className="flex h-[54px] shrink-0 items-center gap-2 border-b border-black/[0.06] bg-white px-2.5">
        <ArrowLeft size={20} className="text-[#54656f]" />
        <Monogram size={34} />
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-[14.5px] font-semibold">QMC Any Car Service</div>
          <div className="h-[15px] text-[11.5px] text-[#667781]">
            {typing ? <span className="font-medium text-wa-deep">typing…</span> : 'Business account'}
          </div>
        </div>
        <Video size={20} className="text-[#54656f]" />
        <PhoneIcon size={18} className="ml-3 text-[#54656f]" />
        <MoreVertical size={18} className="ml-2 text-[#54656f]" />
      </div>

      {/* thread */}
      <div
        ref={scroller}
        className="no-scrollbar relative flex-1 overflow-y-auto px-2.5 pb-3 pt-2"
        style={{
          backgroundImage:
            'radial-gradient(rgba(17,27,33,0.045) 1.2px, transparent 1.3px), radial-gradient(rgba(17,27,33,0.035) 1px, transparent 1.1px)',
          backgroundSize: '22px 22px, 34px 34px',
          backgroundPosition: '0 0, 11px 17px',
        }}
      >
        <div className="mx-auto mb-2 mt-1 flex max-w-[92%] items-start gap-1.5 rounded-lg bg-[#fff5c4] px-2.5 py-1.5 text-center text-[10.5px] leading-snug text-[#54656f]">
          <Lock size={10} className="mt-[2px] shrink-0" />
          <span>This business uses a secure service from Meta to manage this chat.</span>
        </div>

        <div className="flex flex-col gap-[7px]">
          <AnimatePresence initial={false}>
            {messages.map((m, i) => {
              const showDay = i === 0 || chatDay(messages[i - 1].at) !== chatDay(m.at);
              const mine = m.from === 'customer';
              const hasButtons = !!m.buttons?.length;
              const live = m.id === lastWithButtons;
              return (
                <Fragment key={m.id}>
                  {showDay && (
                    <div className="my-1 self-center rounded-md bg-white/95 px-2.5 py-[3px] text-[10.5px] font-medium uppercase tracking-wide text-[#54656f] shadow-[0_1px_0.5px_rgba(11,20,26,0.1)]">
                      {chatDay(m.at)}
                    </div>
                  )}
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={cn('flex', mine ? 'justify-end' : 'justify-start')}
                  >
                    <div className="relative max-w-[86%]">
                      <svg
                        viewBox="0 0 8 13"
                        width="8"
                        height="13"
                        className={cn('absolute top-0', mine ? '-right-[7px] text-wa-bubble' : '-left-[7px] text-white')}
                        aria-hidden="true"
                      >
                        <path d={mine ? 'M0 0h8L1.5 8.5C1 9.2 0 9 0 8Z' : 'M8 0H0l6.5 8.5C7 9.2 8 9 8 8Z'} fill="currentColor" />
                      </svg>
                      <div
                        className={cn(
                          'relative px-2.5 pb-[7px] pt-[6px] text-[13px] leading-[1.4] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]',
                          mine ? 'rounded-lg rounded-tr-none bg-wa-bubble' : 'rounded-lg rounded-tl-none bg-white',
                          hasButtons && 'rounded-b-none',
                        )}
                      >
                        <span className="whitespace-pre-line break-words">
                          <RichText text={m.text} />
                        </span>
                        {/* room for the timestamp (and the double tick on sent messages) */}
                        <span className={cn('inline-block', mine ? 'w-[80px]' : 'w-[60px]')} />
                        <span className="absolute bottom-[5px] right-2 flex items-center gap-[3px] text-[10.5px] text-[#667781]">
                          {timeLabel(m.at)}
                          {mine && <CheckCheck size={15} className="text-[#53bdeb]" />}
                        </span>
                      </div>
                      {hasButtons && (
                        <div className="overflow-hidden rounded-b-lg bg-white shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                          {m.buttons!.map((b) => {
                            const isPressed = live && pressed === b;
                            return (
                              <button
                                key={b}
                                type="button"
                                onClick={() => onButton?.(b, m)}
                                disabled={!onButton}
                                className={cn(
                                  'relative flex w-full items-center justify-center gap-1.5 overflow-hidden border-t border-black/[0.07] py-[9px] text-[13px] font-medium text-wa-link transition-colors disabled:cursor-default',
                                  onButton && 'hover:bg-[#f5f6f6]',
                                  isPressed && 'bg-[#e3f1f7]',
                                )}
                              >
                                {isPressed && (
                                  <motion.span
                                    className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-wa-link/20"
                                    initial={{ scale: 0, opacity: 0.8 }}
                                    animate={{ scale: 6, opacity: 0 }}
                                    transition={{ duration: 0.7, ease: 'easeOut' }}
                                  />
                                )}
                                {URL_BUTTONS.has(b) ? <ExternalLink size={13} /> : <CornerUpLeft size={13} />}
                                {b}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </Fragment>
              );
            })}
            {typing && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-1 rounded-lg rounded-tl-none bg-white px-3 py-[11px] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-[6px] w-[6px] rounded-full bg-[#8696a0]"
                      animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* composer */}
      <div className="flex shrink-0 items-center gap-1.5 px-1.5 pb-[20px] pt-1.5">
        <div className="flex h-[42px] flex-1 items-center gap-2 rounded-full bg-white px-3 text-[#8696a0] shadow-[0_1px_0.5px_rgba(11,20,26,0.1)]">
          <Smile size={20} />
          <span className="flex-1 text-[14px]">Message</span>
          <Paperclip size={18} />
          <Camera size={18} />
        </div>
        <div className="grid h-[42px] w-[42px] place-items-center rounded-full bg-wa-deep text-white">
          <Mic size={18} />
        </div>
      </div>
    </div>
  );
}
