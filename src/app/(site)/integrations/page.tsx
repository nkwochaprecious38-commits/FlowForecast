import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { Reveal, SectionHead } from '@/components/site/ui';
import { FinalCta } from '@/components/site/home-sections';
import { INTEGRATIONS } from '@/lib/content';

export const metadata: Metadata = { title: 'Integrations' };

export default function Integrations() {
  return (
    <>
      <PageHero badge="Integrations" title="Connects to your" accent="finance stack." sub="What is live today, and what is coming. We label every integration honestly." />
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <Reveal><SectionHead eyebrow="Ecosystem" title="Live and planned integrations" /></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INTEGRATIONS.map((i, k) => (
              <Reveal key={i.name} delay={(k % 3) * 70}><div className="flex h-full items-center gap-4 rounded-2xl border border-ink/10 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg font-bold text-white" style={{ background: i.color }}>{i.name[0]}</span>
                <div className="flex-1"><h3 className="font-sans text-lg font-semibold">{i.name}</h3><p className="text-sm text-muted">{i.note}</p></div>
                <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${i.status === 'Live' ? 'bg-emerald-50 text-emerald-700' : 'bg-mist text-muted'}`}>{i.status}</span>
              </div></Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-muted">Need a connector sooner? <a href="/contact" className="font-semibold text-brand">Tell us which one</a>.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
