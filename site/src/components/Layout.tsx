import { Menu, Phone } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SERVICES } from '../data/content';
import { SITE, telHref, waHref } from '../lib/site';
import { Wordmark } from './Brand';
import { WhatsAppIcon } from './common';

const LINKS = [
  { to: '/#services', label: 'Services' },
  { to: '/#pick-drop', label: 'Pick & drop' },
  { to: '/#insurance', label: 'Insurance' },
  { to: '/track', label: 'Track my car' },
  { to: '/#reviews', label: 'Reviews' },
  { to: '/#contact', label: 'Contact' },
];

const CLEAN_KEY = 'qmc-clean';

/** `?clean=1` hides the concept tag for screen recording; `?clean=0` restores it. */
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
    <header className="dark sticky top-0 z-50 border-b border-white/[0.08] bg-ink/[0.97] md:bg-ink/90 md:backdrop-blur-xl">
      <div className="wrap flex h-16 items-center gap-6 md:h-[72px]">
        <Link to="/" aria-label="QMC Any Car Service, home" className="shrink-0">
          <Wordmark size="sm" />
        </Link>
        <nav className="ml-6 hidden items-center gap-7 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-[14px] font-medium text-white/65 transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <a href={telHref} className="btn btn-line btn-sm hidden md:inline-flex">
            <Phone size={15} />
            {SITE.phoneDisplay}
          </a>
          <Link to="/book" className="btn btn-amber btn-sm hidden sm:inline-flex">
            Book free pickup
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-white lg:hidden" aria-label="Open menu">
                <Menu size={18} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="dark w-[86vw] border-white/10 bg-ink p-0 text-white sm:max-w-sm">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-full flex-col overflow-y-auto px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-16">
                <nav className="flex flex-col" aria-label="Mobile">
                  {LINKS.map((l) => (
                    <Link key={l.to} to={l.to} className="display border-b border-white/[0.08] py-3 text-[30px] text-white min-[400px]:py-3.5 min-[400px]:text-[32px]">
                      {l.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto grid gap-2.5 pt-8">
                  <Link to="/book" className="btn btn-amber btn-lg">
                    Book free pickup
                  </Link>
                  <a href={telHref} className="btn btn-line btn-lg">
                    <Phone size={16} /> Call {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function FooterLinks({ title, links }: { title: string; links: { label: string; to?: string; href?: string }[] }) {
  return (
    <div>
      <div className="mb-2.5 text-[13px] font-medium text-white/40 md:mb-3">{title}</div>
      <ul className="space-y-0.5 md:space-y-1">
        {links.map((l) => (
          <li key={l.label}>
            {l.to ? (
              <Link to={l.to} className="block py-1.5 text-[15px] text-white/75 transition hover:text-white">
                {l.label}
              </Link>
            ) : (
              <a href={l.href} target={l.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block py-1.5 text-[15px] text-white/75 transition hover:text-white">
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
    <footer className="dark relative overflow-hidden border-t border-white/[0.07] bg-ink pt-14 md:pt-20">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Wordmark size="md" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/55">
              Multi-brand servicing, running repairs and body-shop jobs for all passenger cars, in Verna Industrial Estate, Goa.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href={telHref} className="btn btn-line btn-sm">
                <Phone size={15} /> {SITE.phoneDisplay}
              </a>
              <a href={waHref('Hi QMC, I need help with my car.')} target="_blank" rel="noreferrer" className="btn btn-line btn-sm">
                <WhatsAppIcon size={15} className="text-wa" /> WhatsApp
              </a>
            </div>
          </div>
          <FooterLinks title="Services" links={SERVICES.map((s) => ({ label: s.title, to: `/book?service=${s.id}` }))} />
          <FooterLinks
            title="Your car"
            links={[
              { label: 'Book free pickup', to: '/book' },
              { label: 'Track my car', to: '/track' },
              { label: 'Reviews', to: '/#reviews' },
              { label: 'Questions', to: '/#faq' },
            ]}
          />
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-2.5 text-[13px] font-medium text-white/40 md:mb-4">Visit</div>
            <address className="space-y-1 text-[15px] not-italic leading-relaxed text-white/75">
              {SITE.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <div className="mt-3 text-[15px] text-white/75">{SITE.hours}</div>
            <a href={SITE.directionsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block py-2 text-[14px] font-semibold text-amber underline-offset-4 hover:underline">
              Get directions
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 md:mt-16 text-[12.5px] text-white/45 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} QMC Any Car Service · Verna, Goa</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Concept redesign by Functional Enterprises · not the live QMC site</span>
            <Link to="/credits" className="-my-2 py-2 hover:text-white">
              Image credits
            </Link>
          </span>
        </div>
      </div>

      {/* AUTOGEAR-style giant wordmark, cut by the bottom edge */}
      <div aria-hidden="true" className="wrap mt-10 overflow-hidden pb-24 md:pb-0">
        <div className="display -mb-[0.18em] select-none whitespace-nowrap text-[27vw] leading-[0.8] text-amber md:text-[21vw] xl:text-[290px]">
          QMC Goa
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/book')) return null;
  return (
    <div className="dark fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/[0.97] px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <div className="grid grid-cols-[1fr_1.25fr_1.5fr] gap-2">
        <a href={telHref} className="btn btn-line btn-sm h-11 px-2">
          <Phone size={15} />
          Call
        </a>
        <a href={waHref('Hi QMC, I need help with my car.')} target="_blank" rel="noreferrer" className="btn btn-line btn-sm h-11 px-2">
          <WhatsAppIcon size={15} className="text-wa" />
          WhatsApp
        </a>
        <Link to="/book" className="btn btn-amber btn-sm h-11 px-2">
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
        {/* A page loading for the first time keeps the screen height, so the footer doesn't jump up. */}
        <Suspense fallback={<div className="min-h-svh" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
      <ConceptBadge />
    </>
  );
}
