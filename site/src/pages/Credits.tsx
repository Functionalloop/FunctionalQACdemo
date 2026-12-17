import { useEffect } from 'react';
import { CREDITS } from '../data/credits';
import { responsive } from '../lib/img';

export function Credits() {
  useEffect(() => {
    document.title = 'Credits · QMC Any Car Service (concept)';
  }, []);

  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
        <h1 className="h-section">Image credits</h1>
        <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-ink/65">
          This is a concept redesign of the QMC Any Car Service website by Functional Enterprises. It is not the live QMC site and is not
          used commercially. Car photos show current Indian-market models photographed in India. Every photo has been cropped, some are shown
          faded or in greyscale, and number plates are blurred; adapted images keep their original licence.
        </p>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {CREDITS.map((c) => (
            <li key={c.file + c.use} className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[128px_minmax(0,1fr)]">
              <img {...responsive(c.file)} sizes="128px" alt="" loading="lazy" decoding="async" className="h-20 w-32 rounded-md object-cover" />
              <div className="min-w-0">
                <div className="text-[13px] text-ink/50">{c.use}</div>
                <a href={c.url} target="_blank" rel="noreferrer" className="mt-1 block truncate font-semibold hover:underline">
                  {c.title}
                </a>
                <div className="mt-0.5 text-[14px] text-ink/60">
                  {c.author} ·{' '}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}{' '}
                  · {c.source}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid grid-cols-1 gap-8 text-[14.5px] leading-relaxed text-ink/70 sm:grid-cols-2">
          <div>
            <div className="font-semibold text-ink">Type</div>
            <p className="mt-2">Barlow Condensed, Inter and JetBrains Mono, all under the SIL Open Font License, via Fontsource.</p>
          </div>
          <div>
            <div className="font-semibold text-ink">Icons, components & map</div>
            <p className="mt-2">Lucide icons (ISC licence). Components adapted from shadcn/ui, Magic UI, Aceternity UI and React Bits, under their own licences. WhatsApp glyph from Simple Icons (CC0). Map © Google.</p>
          </div>
          <div>
            <div className="font-semibold text-ink">Brand</div>
            <p className="mt-2">The QMC wordmark and monogram on this site are a proposal by Functional Enterprises, not QMC’s current logo.</p>
          </div>
          <div>
            <div className="font-semibold text-ink">Copy & reviews</div>
            <p className="mt-2">
              Service descriptions and FAQs come from QMC’s own pages. Reviews are quoted from QMC’s public Google listing. Customers, jobs and
              estimate amounts in the tracker are samples.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
