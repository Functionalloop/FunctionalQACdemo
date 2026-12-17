import { ArrowUpRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/content';
import { SITE, telHref, waHref } from '../lib/site';
import { Wordmark } from './Brand';
import { WhatsAppIcon } from './ui';

const LINKS = [
  { to: '/#services', label: 'Services' },
  { to: '/#pick-drop', label: 'Pick & drop' },
  { to: '/#insurance', label: 'Insurance' },
  { to: '/track', label: 'Track my car' },
  { to: '/#reviews', label: 'Reviews' },
  { to: '/#contact', label: 'Contact' },
];

const CLEAN_KEY = 'qmc-clean';

/** `?clean=1` hides demo chrome (concept tag, demo controls) for screen recording; `?clean=0` restores it. */
export function useClean() {
  const [params] = useSearchParams();
  const q = params.get('clean');
  if (q === '1') sessionStorage.setItem(CLEAN_KEY, '1');
  if (q === '0') sessionStorage.removeItem(CLEAN_KEY);
  return sessionStorage.getItem(CLEAN_KEY) === '1';
}

export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    let tries = 0;
    let timer: number | undefined;
    const tick = () => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (tries++ < 30) timer = window.setTimeout(tick, 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname, loc.hash]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-4 px-5 md:px-8">
        <Link to="/" aria-label="QMC Any Car Service, home" className="shrink-0">
          <Wordmark size="sm" />
        </Link>
        <nav className="ml-8 hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-3.5 py-2 text-[14px] font-medium text-white/65 transition hover:bg-white/[0.06] hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={telHref} className="hidden items-center gap-2 rounded-full px-3 py-2 text-[14px] font-semibold text-white/85 transition hover:text-white md:flex">
            <Phone size={15} className="text-amber" />
            {SITE.phoneDisplay}
          </a>
          <Link to="/book" className="btn btn-amber btn-sm hidden sm:inline-flex">
            Book free pickup
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/[0.07] bg-ink lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col px-5 py-4">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} className="display border-b border-white/[0.06] py-3 text-[34px] text-white">
                  {l.label}
                </Link>
              ))}
              <Link to="/book" className="btn btn-amber btn-lg mt-5">
                Book free pickup
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function FooterLinks({ title, links }: { title: string; links: { label: string; to?: string; href?: string }[] }) {
  return (
    <div>
      <div className="eyebrow mb-4 text-white/40">{title}</div>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            {l.to ? (
              <Link to={l.to} className="text-[15px] text-white/75 transition hover:text-amber">
                {l.label}
              </Link>
            ) : (
              <a href={l.href} target={l.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-[15px] text-white/75 transition hover:text-amber">
                {l.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink pb-28 pt-20 md:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Wordmark size="md" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/55">
              Multi-brand servicing, running repairs and body-shop jobs for all passenger cars, in Verna Industrial Estate, Goa.
            </p>
          </div>
          <FooterLinks title="Services" links={SERVICES.map((s) => ({ label: s.title, to: `/book?service=${s.id}` }))} />
          <FooterLinks
            title="Your car"
            links={[
              { label: 'Book free pickup', to: '/book' },
              { label: 'Track my car', to: '/track' },
              { label: 'WhatsApp us', href: waHref('Hi QMC, I need help with my car.') },
              { label: `Call ${SITE.phoneDisplay}`, href: telHref },
            ]}
          />
          <div>
            <div className="eyebrow mb-4 text-white/40">Visit</div>
            <address className="space-y-1 text-[15px] not-italic leading-relaxed text-white/75">
              {SITE.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <div className="mono mt-3 text-[13px] text-amber">{SITE.hours}</div>
            <a href={SITE.directionsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-amber">
              <MapPin size={15} /> Get directions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="display mt-16 select-none text-[24vw] leading-[0.74] text-white/[0.045] md:text-[18.5vw]">
          QMC<span className="text-signal/40">.</span>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/45 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} QMC Any Car Service · Verna, Goa</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Concept redesign by Functional Enterprises · not the live QMC site</span>
            <Link to="/credits" className="hover:text-white">
              Image credits
            </Link>
            <Link to="/workshop" className="hover:text-white">
              Staff board (demo)
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
      <div className="grid grid-cols-[1fr_1.25fr_1.5fr] gap-2">
        <a href={telHref} className="btn btn-line btn-sm px-2">
          <Phone size={15} />
          Call
        </a>
        <a href={waHref('Hi QMC, I need help with my car.')} target="_blank" rel="noreferrer" className="btn btn-line btn-sm px-2">
          <WhatsAppIcon size={15} className="text-wa" />
          WhatsApp
        </a>
        <Link to="/book" className="btn btn-amber btn-sm px-2">
          Book pickup
        </Link>
      </div>
    </div>
  );
}

export function ConceptBadge() {
  const clean = useClean();
  if (clean) return null;
  return (
    <div className="mono pointer-events-none fixed bottom-4 left-4 z-40 hidden rounded-full border border-white/10 bg-ink/90 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-white/55 backdrop-blur md:block">
      Concept · Functional Enterprises
    </div>
  );
}

export function SiteLayout() {
  return (
    <>
      <ScrollManager />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <ConceptBadge />
    </>
  );
}
